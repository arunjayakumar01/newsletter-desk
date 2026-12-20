/** What the pane shows. The papers themselves live in the shared folder, not here. */
export type View = {
  screen: 'feed' | 'article' | 'brief' | 'pitch' | 'sources'
  /** A domain's name, or '' for every domain. */
  domain: string
  page: number
  articleId: string
  /** What is running now, as the person reads it; '' when idle. */
  busy: string
  /** 0 to 1 while a refresh runs. */
  progress: number
  /** The last thing that went wrong, or '' . */
  note: string
  /** Bumped when the shared folder changed, so the pane draws again. */
  rev: number
}

declare module 'claude-code' {
  interface PluginState {
    newsletter: { view: Shaped<View> }
  }
}
