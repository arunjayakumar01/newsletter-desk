// Types for core.js, read by the mod's type-check. The page uses core.js untyped.
export type FeedSpec = { type: 'crossref'; issn: string } | { type: 'rss'; url: string; note?: string } | null
export type Source = {
  id: string
  name: string
  domain: string
  publisher: string
  kind: string
  origin: string
  focus: string
  status: string
  feed: FeedSpec
  on: boolean
}
export type Article = {
  id: string
  sourceId: string
  title: string
  link: string
  date: string | null
  authors: string
  abstract: string
  seenAt?: string
}
export type Settings = { pollMinutes: number; perSource: number; summariser: string }
export type Config = { v: 1; sources: Source[]; settings: Settings }
export type FeedFile = {
  v: 1
  fetchedAt: string
  articles: Article[]
  summaries: Record<string, string>
  digests: Record<string, { text: string; at: string }>
  errors: Record<string, string>
}
export type Fetched = { articles: Article[]; errors: Record<string, string> }

export const DEFAULT_SETTINGS: Settings
export const POLL_CHOICES: number[]
export const FOLDER: string
export const RECENT_MS: number
export function plain(markup: unknown): string
export function feedUrl(source: Pick<Source, 'feed'>, rows: number): string | null
export function parseFeed(source: Source, text: string): Article[]
export function refresh(job: {
  sources: Source[]
  perSource: number
  fetchText: (url: string) => Promise<string>
  pause?: (ms: number) => Promise<unknown>
  onProgress?: (index: number, total: number, source: Source | null) => void
}): Promise<Fetched>
export function allFailed(fetched: Fetched): boolean
export function mergeFeed(feed: FeedFile | null, fetched: Fetched, sources: Source[], now: number): { feed: FeedFile; added: number }
export function inDomain(articles: Article[], sources: Source[], domain: string): Article[]
export function domainsOf(sources: Source[]): string[]
export function summaryPrompt(article: Article, source: Source | undefined): string
export function digestPrompt(title: string, articles: Article[], sources: Source[]): string
export function issueMarkdown(title: string, digest: string, articles: Article[], sources: Source[], now: number): string
export function timeAgo(iso: string, now: number): string
export function isDue(feed: FeedFile | null, settings: Settings, now: number): boolean
export function sourceFromText(text: string, domain: string, taken: Source[]): Source | null
export function pollLabel(minutes: number): string
