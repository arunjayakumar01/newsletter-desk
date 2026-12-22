import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

const HOME = '/home/reader'
const CONFIG = `${HOME}/.claude/newsletter/config.json`
const PANE = {
  plugin: 'newsletter',
  component: 'Pane',
  requestId: 'newsletter',
  props: {
    title: 'Newsletter desk',
    isFocused: false,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 30 },
    view: {},
  },
} as const

const ONE_JOURNAL = JSON.stringify({
  v: 1,
  settings: { pollMinutes: 0, perSource: 4, summariser: 'claude' },
  sources: [
    {
      id: 'agricultural-systems',
      name: 'Agricultural Systems',
      domain: 'Agriculture',
      publisher: 'Elsevier',
      kind: 'Academic journal',
      origin: 'International',
      focus: '',
      status: 'unchecked',
      feed: { type: 'crossref', issn: '0308-521X' },
      on: true,
    },
  ],
})
const CROSSREF = JSON.stringify({
  message: {
    items: [
      { DOI: '10.1/abc', title: ['Biochar for sustainable agriculture'], created: { 'date-time': '2026-12-19T04:00:00Z' } },
    ],
  },
})

const FEED = `${HOME}/.claude/newsletter/feed.json`
const ONE_PAPER = JSON.stringify({
  v: 1,
  fetchedAt: '2026-12-19T05:00:00Z',
  articles: [
    {
      id: '10.1/abc',
      sourceId: 'agricultural-systems',
      title: 'Biochar for sustainable agriculture',
      link: 'https://doi.org/10.1/abc',
      date: '2026-12-19T04:00:00Z',
      authors: '',
      abstract: '',
    },
  ],
  summaries: {},
  digests: {},
  errors: {},
})
/** A PNG of one pixel: the engine refuses a pane whose picture does not begin as a PNG does. */
const COVER = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='
const PITCH = '# Openings in soil carbon\n\n### Biochar for sustainable agriculture\n- Lead: a farm lender.'

/** Stands for the engine: a disk held in a Map, a clock the test moves, a network that answers Crossref. */
function machine(on: On, files: Map<string, string>) {
  mock.env(on, { HOME })
  const clock = mock.clock(on, { now: Date.parse('2026-12-20T00:00:00Z') })
  const fetched: string[] = []
  on('command.register', () => ({ value: { command: 'newsletter' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('ui.toast', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('process.run', () => ({
    value: { exitCode: 0, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false },
  }))
  on('fs.exists', (_, e) => ({ value: files.has(e.path) }))
  // A cover is read as bytes. This disk holds a sound picture for all sectors and a damaged one
  // for Agriculture; any other is missing.
  on('fs.read', (_, e) => {
    if (e.as !== 'bytes') return { value: files.get(e.path) ?? '' }
    if (e.path.endsWith('/covers/all.png')) return { value: { base64: COVER } }
    if (e.path.endsWith('/covers/agriculture.png')) return { value: { base64: 'bm90IGEgcG5n' } }

    return { deny: `no such file: ${e.path}` }
  })
  const prompts: string[] = []
  on('model.complete', (_, e) => {
    prompts.push(e.prompt)

    return {
      value: {
        isAnswered: true,
        text: PITCH,
        usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
      },
    }
  })
  on('fs.stat', (_, e) => ({
    value: { kind: 'file', size: 1, mtimeMs: (files.get(e.path) ?? '').length, isLink: false, version: 1 },
  }))
  on('fs.write', (_, e) => {
    files.set(e.path, e.text)

    return { value: undefined }
  })
  on('fs.rename', (_, e) => {
    files.set(e.to, files.get(e.from) ?? '')
    files.delete(e.from)

    return { value: undefined }
  })
  on('http.fetch', (_, e) => {
    fetched.push(e.url)

    return { value: { status: 200, ok: true, headers: {}, text: CROSSREF } }
  })

  return { clock, fetched, prompts }
}

test('a sector whose cover is damaged borrows the one for all sectors, and Pitch writes for the saved company', async ($, on) => {
  const config = JSON.parse(ONE_JOURNAL)
  config.settings.company = { name: 'Acme' }
  const files = new Map([
    [CONFIG, JSON.stringify(config)],
    [FEED, ONE_PAPER],
  ])
  const { clock, prompts } = machine(on, files)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  // A phone draws a picture's words, never the picture, so it gets none.
  const phone = await $.ui.mount({ ...PANE, surface: 'mobile' })
  expect(await phone.find({ type: 'Image' })).toBeUndefined()
  await phone.unmount()

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.select({ key: 'domain', value: 'Agriculture' })
  // The banner is four to one, so on 60 columns of cells twice as tall as wide it takes 8 rows.
  const drawn = await ui.drawn()
  expect(drawn.type === 'Box' && drawn.children?.[0]).toMatchObject({
    type: 'Image',
    props: { source: { png: COVER }, columns: 60, rows: 8 },
  })

  await ui.press({ key: 'pitch' })
  await ui.press({ key: 'write' })
  await clock.settle()

  // The name comes from the saved profile, what it sells from the default one.
  expect(prompts[0]).toMatch(/About Acme: A climate fintech company/)
  expect(prompts[0]).toMatch(/\(Agriculture\)/)
  expect(JSON.parse(files.get(FEED) ?? '{}').digests['pitch:Agriculture'].text).toBe(PITCH)
  expect((await ui.find({ key: 'paper:10.1/abc' }))?.text).toMatch(/Open the paper: Biochar/)
  await ui.unmount()
})

test('a damaged config file is reported and left as it is', async ($, on) => {
  const damaged = '{"v":1,"sources":['
  const files = new Map([[CONFIG, damaged]])
  machine(on, files)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })

  expect(await ui.find({ type: 'Text', text: /cannot read its folder/ })).toBeDefined()
  expect(files.get(CONFIG)).toBe(damaged)
  await ui.unmount()
})

test('Refresh fetches the feed and lists its paper, on terminal and desktop', async ($, on) => {
  const files = new Map([[CONFIG, ONE_JOURNAL]])
  const { clock, fetched } = machine(on, files)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    await ui.press({ key: 'refresh' })
    // The refresh pauses between sources on the clock, which only the test moves.
    await clock.advance(1000)
    await clock.settle()

    const row = await ui.find({ key: 'paper:10.1/abc' })
    expect(row?.text).toMatch(/Biochar for sustainable agriculture/)
    expect(row?.text).toMatch(/Agricultural Systems/)
    await ui.unmount()
  }

  expect(fetched[0]).toMatch(/api\.crossref\.org\/journals\/0308-521X\/works/)
  expect(JSON.parse(files.get(`${HOME}/.claude/newsletter/feed.json`) ?? '{}').articles).toHaveLength(1)
})

test('the pane links to the desktop app only after its person saves the link of their own copy', async ($, on) => {
  const files = new Map([
    [CONFIG, ONE_JOURNAL],
    [FEED, ONE_PAPER],
  ])
  const { clock } = machine(on, files)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const button = { type: 'Link', text: 'Open the desktop app' }
  const run = (args: string) =>
    $.command.run({ command: 'newsletter', args, origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } })
  expect(await ui.find(button)).toBeUndefined()

  // Only a page on claude.ai becomes a button.
  const refused = await run('app https://example.com/page')
  expect(refused.text).toMatch(/starts with https:\/\/claude\.ai\/artifact\//)
  expect(JSON.parse(files.get(CONFIG) ?? '{}').settings.appUrl).toBeUndefined()

  await run('app https://claude.ai/artifact/mine')
  await clock.settle()
  expect(JSON.parse(files.get(CONFIG) ?? '{}').settings.appUrl).toBe('https://claude.ai/artifact/mine')
  expect((await ui.find(button))?.props.href).toBe('https://claude.ai/artifact/mine')
  await ui.unmount()
})
