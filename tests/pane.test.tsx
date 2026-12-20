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
  on('fs.read', (_, e) => ({ value: files.get(e.path) ?? '' }))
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

  return { clock, fetched }
}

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
