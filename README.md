# Newsletter desk

A pane for Claude Code that keeps up with research journals. It fetches the newest papers from 128 journal and report sources in ten sectors (agriculture, livestock, banking, insurance, energy, marine, defence, mobility and transportation, climate change, climate finance). When you press the button for it, Claude writes a two-sentence summary of a paper or a one-page briefing of a sector.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install newsletter --marketplace arunjayakumar01/newsletter-desk
```

Answer `y` to add the marketplace, then pick a scope. The user scope is listed first; Enter takes it.

From a shell:

```
claude plugin install newsletter --marketplace arunjayakumar01/newsletter-desk
```

In the Claude desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, then **Add marketplace** with `arunjayakumar01/newsletter-desk`, then **Add plugin**.

## Use

`/newsletter` opens the pane. `/newsletter refresh` opens it and fetches at once.

- **Refresh** fetches every switched-on source that has a feed, one at a time. A full pass takes about a minute.
- **Brief me** writes a briefing from the 40 newest papers in the chosen domain. You can copy it as Markdown or save it as a file.
- **Sources** switches sources on and off, sets a timer for fetching, and adds your own source by ISSN or RSS address.

## What it does on your computer

- **Files:** it keeps its source list and its papers in `~/.claude/newsletter/` (`config.json`, `feed.json`, and saved briefings in `issues/`).
- **Network:** it reads `api.crossref.org` for journals and the RSS address of each report source. It fetches only when you press Refresh, unless you pick a timer under Sources.
- **Claude usage:** summaries and briefings are written only when you press their button, and they count toward your own usage.
- **Systems:** macOS and Linux. It does not run on Windows yet.

Of the 128 sources, 105 have a feed. The other 23 are annual reports and magazines that publish no feed; they are listed but never fetched.

The pane's **Open the desktop app** link goes to a companion page on claude.ai. It opens only for people its owner has shared it with.
