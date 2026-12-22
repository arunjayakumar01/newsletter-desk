import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { View } from '../types'
// core.js is the feed engine, which the desktop app page runs too.
// sources.js is the list a new install starts from.
import * as core from './core.js'
import type { Article, Config, FeedFile } from './core.js'
import { SOURCES } from './sources.js'

const PANE = 'newsletter'
const TITLE = 'Newsletter desk'
/** The desktop app is a page each person keeps in their own Claude, so its link is a setting, not a constant. */
const APP_PAGES = 'https://claude.ai/artifact/'
/** The saved link, if it is one this pane may show as a button: a page on claude.ai and nothing else. */
const appLink = (config: Config) => (config.settings.appUrl?.startsWith(APP_PAGES) ? config.settings.appUrl : '')
const AGENT = 'newsletter-desk/0.1'
const ROWS = 8
const EMPTY: FeedFile = { v: 1, fetchedAt: '', articles: [], summaries: {}, digests: {}, errors: {} }

// Change the tag when View's fields change: it declines what an earlier
// version stored, which outlives a reload.
const view = atom(
  { plugin: 'newsletter', key: 'view' } as const,
  { screen: 'feed', domain: '', page: 0, articleId: '', busy: '', progress: 0, note: '', rev: 0 },
  { shape: 'view-1' },
)

/**
 * The shared folder as last read. The desktop app reads and writes the same
 * two files, so this is a cache, not the truth: `seen` holds each file's
 * modified time and the timer reloads when either moves.
 */
type Disk = { folder: string; config: Config; feed: FeedFile; seen: { config: number; feed: number } }
let disk: Disk | undefined
let isRefreshing = false

const message = (error: unknown) => (error instanceof Error ? error.message : String(error))
const patch = ($: EngineInterface, change: Partial<View>) => update($, view, now => ({ ...now, ...change }))
const redraw = ($: EngineInterface, change: Partial<View> = {}) =>
  update($, view, now => ({ ...now, ...change, rev: now.rev + 1 }))

/** Missing reads as undefined. A file that is there but not JSON throws, so it is never overwritten with defaults. */
async function readJson<T>($: EngineInterface, path: string): Promise<T | undefined> {
  if (!(await $.fs.exists(path))) return undefined
  return JSON.parse(await $.fs.read(path)) as T
}

/** Written beside the file, then renamed over it, so the app never reads half a file. */
async function writeJson($: EngineInterface, path: string, value: unknown) {
  await $.fs.write(`${path}.tmp`, JSON.stringify(value))
  await $.fs.rename(`${path}.tmp`, path)
}

const modified = async ($: EngineInterface, path: string) =>
  (await $.fs.exists(path)) ? (await $.fs.stat(path)).mtimeMs : 0

async function load($: EngineInterface): Promise<Disk> {
  // ponytail: HOME only, so macOS and Linux. Read USERPROFILE too if this goes to Windows.
  const home = await $.env.get('HOME')
  if (!home) throw new Error('HOME is not set, so there is nowhere to keep the feed.')
  const folder = `${home}/${core.FOLDER}`
  await $.process.run(['mkdir', '-p', `${folder}/issues`])
  const config = (await readJson<Config>($, `${folder}/config.json`)) ?? {
    v: 1,
    sources: SOURCES,
    settings: core.DEFAULT_SETTINGS,
  }
  const feed = (await readJson<FeedFile>($, `${folder}/feed.json`)) ?? EMPTY
  disk = {
    folder,
    config,
    feed,
    seen: {
      config: await modified($, `${folder}/config.json`),
      feed: await modified($, `${folder}/feed.json`),
    },
  }
  return disk
}

async function save($: EngineInterface, name: 'config' | 'feed') {
  if (!disk) return
  const path = `${disk.folder}/${name}.json`
  await writeJson($, path, disk[name])
  disk.seen[name] = await modified($, path)
}

/** Every change starts from what is on disk now, since the app may have written since we read. */
async function changeConfig($: EngineInterface, change: (config: Config) => Config) {
  const latest = await load($)
  latest.config = change(latest.config)
  await save($, 'config')
  await redraw($)
}

async function runRefresh($: EngineInterface) {
  if (isRefreshing) return
  isRefreshing = true
  let note = ''
  try {
    const { config, feed } = disk ?? (await load($))
    await patch($, { busy: 'Refreshing', progress: 0, note: '' })
    const fetched = await core.refresh({
      sources: config.sources,
      perSource: config.settings.perSource,
      feed,
      pause: ms => $.clock.sleep(ms),
      fetchText: async url => {
        const response = await $.http.fetch(url, { headers: { 'User-Agent': AGENT }, timeoutMs: 30000 })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text
      },
      onProgress: (index, total) => {
        if (index % 5 === 0) void patch($, { progress: total ? index / total : 1 })
      },
    })
    if (core.allFailed(fetched)) {
      note = 'No feed answered. Check the connection, then refresh again.'
    } else {
      const latest = await load($)
      const merged = core.mergeFeed(latest.feed, fetched, latest.config.sources, await $.clock.now())
      latest.feed = merged.feed
      await save($, 'feed')
      $.ui.toast(merged.added ? `${TITLE}: ${merged.added} new papers` : `${TITLE}: nothing new`)
    }
  } catch (error) {
    note = `Refresh stopped: ${message(error)}`
  } finally {
    isRefreshing = false
    await redraw($, { busy: '', progress: 0, note })
  }
}

/** One model call, made only when the person presses a button: it counts toward their usage. */
async function ask($: EngineInterface, label: string, model: string, prompt: string, maxTokens: number) {
  await patch($, { busy: label, note: '' })
  const answer = await $.model.complete({ model, prompt, maxTokens, timeoutMs: 120000 })
  if (answer.isAnswered) return answer.text.trim()
  await patch($, { busy: '', note: `Claude did not answer (${answer.reason}). Try again.` })
  return undefined
}

async function summarise($: EngineInterface, article: Article) {
  try {
    const source = (disk ?? (await load($))).config.sources.find(one => one.id === article.sourceId)
    const text = await ask($, 'Summarising', 'haiku', core.summaryPrompt(article, source), 220)
    if (text === undefined) return
    const latest = await load($)
    latest.feed.summaries[article.id] = text
    await save($, 'feed')
    await redraw($, { busy: '' })
  } catch (error) {
    await patch($, { busy: '', note: `Could not summarise: ${message(error)}` })
  }
}

const briefTitle = (domain: string) => (domain ? `${domain} briefing` : 'All-domains briefing')
/** A sector's name as a file name holds it; '' is every sector. */
const slug = (domain: string) => (domain || 'all').toLowerCase().replace(/[^a-z0-9]+/g, '-')
/** Who the pitch is written for. The desktop app's Settings and this pane save the same profile. */
const companyOf = (config: Config) => ({ ...core.COMPANY, ...config.settings.company })
/** Where a sector's note is kept in feed.json; the desktop app reads and writes the same keys. */
const noteKey = (domain: string, isPitch: boolean) => (isPitch ? 'pitch:' : '') + (domain || 'all')

/** Each sector's banner as base64, read once; '' where there is none to read. */
const covers = new Map<string, string>()
/** The eight bytes every PNG file opens with, as base64 writes them. */
const PNG_START = 'iVBORw0KGgo'

/** A sector without a picture of its own borrows the one for all sectors, as the desktop app does. */
async function cover($: EngineInterface, domain: string): Promise<string> {
  const name = slug(domain)
  if (!covers.has(name)) {
    // A picture that is missing, or does not begin as a PNG does, is left out: the engine
    // refuses a whole pane for one bad Image, and the pane must not go blank for its decoration.
    const read = $.fs.read(`${$.plugin.root}/covers/${name}.png`, { as: 'bytes' })
    covers.set(name, await read.then(file => (file.base64.startsWith(PNG_START) ? file.base64 : ''), () => ''))
  }
  return covers.get(name) || (domain ? cover($, '') : '')
}

/** Claude writes the sector's briefing, or its pitch note, and the shared feed file keeps it. */
async function writeNote($: EngineInterface, domain: string, isPitch: boolean) {
  try {
    const { config, feed } = disk ?? (await load($))
    const papers = core.inDomain(feed.articles, config.sources, domain)
    if (papers.length === 0) {
      await patch($, { note: 'No papers to read yet. Refresh first.' })
      return
    }
    const prompt = isPitch
      ? core.pitchPrompt(companyOf(config), domain || 'all sectors', papers, config.sources)
      : core.digestPrompt(briefTitle(domain), papers, config.sources)
    const text = await ask($, isPitch ? 'Finding openings' : 'Writing the briefing', 'sonnet', prompt, isPitch ? 1200 : 900)
    if (text === undefined) return
    const latest = await load($)
    latest.feed.digests[noteKey(domain, isPitch)] = { text, at: new Date(await $.clock.now()).toISOString() }
    await save($, 'feed')
    await redraw($, { busy: '' })
  } catch (error) {
    await patch($, { busy: '', note: `Could not write the ${isPitch ? 'pitch note' : 'briefing'}: ${message(error)}` })
  }
}

/** Once a minute: pick up what the desktop app changed, then refresh if the interval has passed. */
async function tick($: EngineInterface) {
  const current = disk ?? (await load($))
  const config = await modified($, `${current.folder}/config.json`)
  const feed = await modified($, `${current.folder}/feed.json`)
  if (config !== current.seen.config || feed !== current.seen.feed) {
    await load($)
    await redraw($)
  }
  if (disk && core.isDue(disk.feed, disk.config.settings, await $.clock.now())) await runRefresh($)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'newsletter',
      description: 'Open the newsletter desk: new papers from your journals, briefed by Claude',
      argumentHint: '[refresh | app <link>]',
    })
    if (e.isInteractive) {
      $.clock.every(60_000, () => {
        void tick($).catch(error => patch($, { note: `Sync stopped: ${message(error)}` }))
      })
    }

    return next(e)
  })

  on('command.run', { command: 'newsletter' }, async ($, e) => {
    const [word, link = ''] = e.args.trim().split(/\s+/)
    if (word === 'app') {
      if (!link.startsWith(APP_PAGES))
        return { text: `Give the link of your own copy of the app page. It starts with ${APP_PAGES} and the README says how to make one.` }
      try {
        await changeConfig($, one => ({ ...one, settings: { ...one.settings, appUrl: link } }))
      } catch (error) {
        return { text: `The link was not saved: ${message(error)}` }
      }
    }
    const opened = await $.ui.open({ id: PANE, title: TITLE })
    if (word === 'refresh') void runRefresh($)
    const saved = word === 'app' ? ' Its Open the desktop app button now opens your page.' : ''

    return { text: opened.isPlaced ? `${TITLE} is open.${saved}` : `${TITLE} cannot open here: ${opened.reason}` }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Image, Input, Link, Markdown, Progress, Select, Text } = $.ui.resolve(e)
    const shown = await read($, view)
    const go = (change: Partial<View>) => () => patch($, { note: '', ...change })

    let current: Disk
    try {
      current = disk ?? (await load($))
    } catch (error) {
      return (
        <Box flexDirection="column" gap="sm">
          <Text weight="semibold">{TITLE} cannot read its folder</Text>
          <Text color="error">{message(error)}</Text>
          <Text dimColor>
            If config.json or feed.json in ~/{core.FOLDER} is damaged, delete it and open this pane again.
          </Text>
        </Box>
      )
    }
    const { config, feed } = current
    const now = await $.clock.now()
    const names = new Map(config.sources.map(source => [source.id, source.name]))
    const domains = core.domainsOf(config.sources)
    const status = (
      <Box flexDirection="column" gap="xs">
        {shown.busy !== '' && (
          <Progress label={shown.busy} value={shown.busy === 'Refreshing' ? shown.progress : undefined} />
        )}
        {shown.note !== '' && <Text color="warning">{shown.note}</Text>}
      </Box>
    )
    const back = <Button key="back" label="Back to the papers" onPress={go({ screen: 'feed' })} />

    if (shown.screen === 'article') {
      const article = feed.articles.find(one => one.id === shown.articleId)
      if (!article) return <Box flexDirection="column" gap="sm">{back}<Text dimColor>That paper is no longer in the feed.</Text></Box>
      const summary = feed.summaries[article.id]

      return (
        <Box flexDirection="column" gap="sm">
          {back}
          <Text size="heading" weight="semibold">{article.title}</Text>
          <Text dimColor>
            {[names.get(article.sourceId), article.authors, core.timeAgo(article.date ?? article.seenAt ?? '', now)]
              .filter(Boolean)
              .join(' · ')}
          </Text>
          {status}
          {summary ? (
            <Box flexDirection="column" borderStyle="round" paddingX="sm">
              <Text weight="semibold" color="claude">Claude’s summary</Text>
              <Text>{summary}</Text>
            </Box>
          ) : (
            <Button
              key="summarise"
              variant="primary"
              label="Summarise with Claude"
              onPress={() => void summarise($, article)}
            />
          )}
          <Text>{article.abstract || 'The publisher supplied no abstract for this paper.'}</Text>
          {/^https?:\/\//.test(article.link) && article.link.length < 2000 && (
            <Link href={article.link} label="Open the paper" />
          )}
        </Box>
      )
    }

    if (shown.screen === 'brief' || shown.screen === 'pitch') {
      const isPitch = shown.screen === 'pitch'
      const papers = core.inDomain(feed.articles, config.sources, shown.domain)
      const digest = feed.digests[noteKey(shown.domain, isPitch)]
      const who = companyOf(config)
      const scope = shown.domain || 'all sectors'
      const issue = () =>
        isPitch
          ? core.pitchMarkdown(who.name, scope, digest?.text ?? '')
          : core.issueMarkdown(briefTitle(shown.domain), digest?.text ?? '', papers, config.sources, now)
      // ponytail: a paper is matched only when Claude copied its title letter for letter, as the prompt asks.
      const named = new Set(
        (digest?.text ?? '')
          .split('\n')
          .filter(line => line.startsWith('### '))
          .map(line => line.slice(4).trim().toLowerCase()),
      )
      const setCompany = (change: Partial<typeof who>) =>
        changeConfig($, one => ({
          ...one,
          settings: { ...one.settings, company: { ...companyOf(one), ...change } },
        }))

      return (
        <Box flexDirection="column" gap="sm">
          <Box gap="sm" flexWrap="wrap">
            {back}
            <Button
              key="write"
              variant="primary"
              label={isPitch ? (digest ? 'Find openings again' : 'Find openings') : digest ? 'Write it again' : 'Write the briefing'}
              onPress={() => void writeNote($, shown.domain, isPitch)}
            />
            {digest && (
              <Button
                key="copy"
                label="Copy as Markdown"
                onPress={async press => {
                  const copied = await $.ui.copy({ text: issue(), surface: press.surface })
                  $.ui.toast(
                    copied.isCopied
                      ? `${isPitch ? 'Pitch note' : 'Briefing'} copied.`
                      : 'Could not reach the clipboard. Use Save instead.',
                  )
                }}
              />
            )}
            {digest && (
              <Button
                key="save"
                label="Save as a file"
                onPress={async () => {
                  const day = new Date(now).toISOString().slice(0, 10)
                  const path = `${current.folder}/issues/${day}-${slug(shown.domain)}${isPitch ? '-pitch' : ''}.md`
                  await $.fs.write(path, issue())
                  $.ui.toast(`Saved ${path}`)
                }}
              />
            )}
          </Box>
          {status}
          {digest ? (
            <Markdown text={digest.text} />
          ) : isPitch ? (
            <Text dimColor>
              Claude reads the {Math.min(papers.length, 40)} newest papers in {scope} for places where {who.name} has
              something to sell: the lead to approach, the offer, a first piece of paid work and an opening line. It
              counts toward your usage.
            </Text>
          ) : (
            <Text dimColor>
              Claude writes a one-page briefing from the {Math.min(papers.length, 40)} newest papers in{' '}
              {shown.domain || 'all domains'}. It runs on this session’s model and counts toward your usage.
            </Text>
          )}
          {isPitch &&
            papers
              .filter(article => named.has(article.title.toLowerCase()))
              .map(article => (
                <Button key={`paper:${article.id}`} plain onPress={go({ screen: 'article', articleId: article.id })}>
                  Open the paper: {article.title}
                </Button>
              ))}
          {isPitch && digest && (
            <Text dimColor size="caption">
              A lead here is a kind of buyer to look for, not a checked contact. Read the paper before you write to
              anyone.
            </Text>
          )}
          {isPitch && (
            <Input
              key="company"
              label="Pitching for"
              value={who.name}
              submitLabel="Save"
              onSubmit={text => void setCompany({ name: text.trim() || core.COMPANY.name })}
            />
          )}
          {isPitch && (
            <Input
              key="offer"
              label="What it sells"
              rows={4}
              value={who.offer}
              submitLabel="Save"
              onSubmit={text => void setCompany({ offer: text.trim() || core.COMPANY.offer })}
            />
          )}
        </Box>
      )
    }

    if (shown.screen === 'sources') {
      const domain = shown.domain || domains[0] || ''
      const listed = config.sources.filter(source => source.domain === domain)
      const setting = (change: Partial<Config['settings']>) =>
        changeConfig($, one => ({ ...one, settings: { ...one.settings, ...change } }))

      return (
        <Box flexDirection="column" gap="sm">
          {back}
          <Select
            key="poll"
            label="Fetch new papers"
            value={String(config.settings.pollMinutes)}
            options={core.POLL_CHOICES.map(minutes => ({ value: String(minutes), label: core.pollLabel(minutes) }))}
            onSelect={value => void setting({ pollMinutes: Number(value) })}
          />
          <Select
            key="per"
            label="Papers kept from each source"
            value={String(config.settings.perSource)}
            options={[2, 4, 6, 10].map(count => ({ value: String(count), label: `${count} newest` }))}
            onSelect={value => void setting({ perSource: Number(value) })}
          />
          <Select
            key="domain"
            label="Domain"
            value={domain}
            options={domains.map(name => ({ value: name }))}
            onSelect={value => void patch($, { domain: value })}
          />
          {status}
          {listed.map(source => (
            <Button
              key={`source:${source.id}`}
              plain
              onPress={() =>
                changeConfig($, one => ({
                  ...one,
                  sources: one.sources.map(each => (each.id === source.id ? { ...each, on: !each.on } : each)),
                }))
              }
            >
              {source.on ? '● ' : '○ '}
              {source.name}{' '}
              <Text dimColor>
                {source.feed === null
                  ? 'no feed'
                  : source.feed.type === 'crossref'
                    ? `ISSN ${source.feed.issn}`
                    : source.feed.note === 'news'
                      ? 'publisher news'
                      : 'RSS'}
              </Text>
            </Button>
          ))}
          <Input
            key="add"
            label={`Add a source to ${domain}`}
            placeholder="An ISSN or an RSS address, then its name"
            submitLabel="Add"
            onSubmit={text => {
              void changeConfig($, one => {
                const source = core.sourceFromText(text, domain, one.sources)
                return source ? { ...one, sources: [...one.sources, source] } : one
              }).then(() =>
                core.sourceFromText(text, domain, [])
                  ? undefined
                  : patch($, { note: 'Give an ISSN such as 0308-521X, or an address that starts with https://.' }),
              )
            }}
          />
        </Box>
      )
    }

    const papers = core.inDomain(feed.articles, config.sources, shown.domain)
    const pages = Math.max(1, Math.ceil(papers.length / ROWS))
    const page = Math.min(shown.page, pages - 1)
    const live = config.sources.filter(source => source.on && source.feed).length
    // VS Code and the mobile apps draw a picture's words, never the picture, so it is left out there.
    const picture = e.surface === 'terminal' || e.surface === 'desktop' ? await cover($, shown.domain) : ''
    const columns = Math.min(e.props.bodyColumns, 72)

    return (
      <Box flexDirection="column" gap="sm">
        {picture !== '' && (
          // ponytail: the banners are 4 to 1 and a cell is taken as twice as tall as wide; read cellPixels if one looks stretched.
          <Image source={{ png: picture }} columns={columns} rows={Math.max(2, Math.round(columns / 8))} alt=" " />
        )}
        <Box justifyContent="space-between" alignItems="center" gap="sm">
          <Text size="heading" weight="semibold">{TITLE}</Text>
          <Text dimColor size="caption">
            {live} feeds · {feed.fetchedAt ? `fetched ${core.timeAgo(feed.fetchedAt, now)}` : 'not fetched yet'}
          </Text>
        </Box>
        <Box gap="sm" flexWrap="wrap" alignItems="center">
          <Select
            key="domain"
            value={shown.domain}
            options={[{ value: '', label: 'All domains' }, ...domains.map(name => ({ value: name }))]}
            onSelect={value => void patch($, { domain: value, page: 0 })}
          />
          <Button
            key="refresh"
            variant="primary"
            label={shown.busy === 'Refreshing' ? 'Refreshing' : 'Refresh'}
            onPress={() => void runRefresh($)}
          />
          <Button key="brief" label="Brief me" onPress={go({ screen: 'brief' })} />
          <Button key="pitch" label="Pitch" onPress={go({ screen: 'pitch' })} />
          <Button key="sources" label="Sources" onPress={go({ screen: 'sources' })} />
          {appLink(config) !== '' && <Link href={appLink(config)} label="Open the desktop app" />}
        </Box>
        {status}
        {papers.length === 0 && (
          <Text dimColor>
            No papers here yet. The first Refresh asks {live} feeds one at a time and takes a few minutes.
          </Text>
        )}
        {papers.slice(page * ROWS, page * ROWS + ROWS).map(article => (
          <Button key={`paper:${article.id}`} plain onPress={go({ screen: 'article', articleId: article.id })}>
            {now - Date.parse(article.date ?? '') < core.RECENT_MS ? '● ' : ''}
            {article.title}{' '}
            <Text dimColor>
              {names.get(article.sourceId)} · {core.timeAgo(article.date ?? article.seenAt ?? '', now)}
            </Text>
          </Button>
        ))}
        {pages > 1 && (
          <Box gap="sm" alignItems="center">
            {page > 0 && <Button key="newer" label="Newer" onPress={go({ page: page - 1 })} />}
            {page < pages - 1 && <Button key="older" label="Older" onPress={go({ page: page + 1 })} />}
            <Text dimColor size="caption">
              {page * ROWS + 1} to {Math.min(papers.length, page * ROWS + ROWS)} of {papers.length}
            </Text>
          </Box>
        )}
      </Box>
    )
  })
}
