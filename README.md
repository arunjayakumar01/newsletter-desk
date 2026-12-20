# Newsletter desk

A pane for Claude Code that keeps up with research journals. It fetches the newest papers from 128 journal and report sources in ten sectors (agriculture, livestock, banking, insurance, energy, marine, defence, mobility and transportation, climate change, climate finance), under a cover picture for each sector. When you press the button for it, Claude writes a two-sentence summary of a paper, a one-page briefing of a sector, or a pitch note: the papers that open a sales conversation for your company.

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

To move to a newer version later, update the plugin the same way you installed it.

## Use

`/newsletter` opens the pane. `/newsletter refresh` opens it and fetches at once.

- **Refresh** fetches every switched-on source that has a feed. The first pass asks each source in turn and can take a few minutes. After that, one request covers every journal already in the feed, so a pass is much shorter.
- **Brief me** writes a briefing from the 40 newest papers in the chosen sector. You can copy it as Markdown or save it as a file.
- **Pitch** reads the same papers for sales openings: who to approach, what to offer, a first piece of paid work and a line to open with. It writes for the company saved at the foot of that screen, which starts as mistEO's profile. Put your own company's name and what it sells there first. A lead in a pitch note is a kind of buyer to look for, not a checked contact.
- **Sources** switches sources on and off, sets a timer for fetching, and adds your own source by ISSN or RSS address.

The cover pictures draw in the Claude desktop app and in terminals that show images (kitty, Ghostty, iTerm2). Elsewhere the pane works the same without them.

## What it does on your computer

- **Files:** it keeps its source list, your company profile and its papers in `~/.claude/newsletter/` (`config.json`, `feed.json`, and saved briefings and pitch notes in `issues/`).
- **Network:** it reads `api.crossref.org` for journals and the RSS address of each report source. It fetches only when you press Refresh, unless you pick a timer under Sources.
- **Claude usage:** summaries, briefings and pitch notes are written only when you press their button, and they count toward your own usage.
- **Systems:** macOS and Linux. It does not run on Windows yet.

Of the 128 sources, 105 have a feed. The other 23 are annual reports and magazines that publish no feed; they are listed but never fetched.

The pane's **Open the desktop app** link goes to a companion page on claude.ai. It opens only for people its owner has shared it with.
