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

It needs a recent Claude Code. It was checked on 2.1.352 and 2.1.353. On 2.1.282 the install line answers `unknown option '--marketplace'` and the pane opens blank. If you see either, run `claude update` and install again.

In the Claude desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, then **Add marketplace** with `arunjayakumar01/newsletter-desk`, then **Add plugin**.

To move to a newer version later, update the plugin the same way you installed it.

## Use

`/newsletter` opens the pane. `/newsletter refresh` opens it and fetches at once.

- **Refresh** fetches every switched-on source that has a feed. The first pass asks each source in turn and can take a few minutes. After that, one request covers every journal already in the feed, so a pass is much shorter.
- **Brief me** writes a briefing from the 40 newest papers in the chosen sector. You can copy it as Markdown or save it as a file.
- **Pitch** reads the same papers for sales openings: who to approach, what to offer, a first piece of paid work and a line to open with. It writes for the company saved at the foot of that screen, which starts as mistEO's profile. Put your own company's name and what it sells there first. A lead in a pitch note is a kind of buyer to look for, not a checked contact.
- **Sources** switches sources on and off, sets a timer for fetching, and adds your own source by ISSN or RSS address.

The cover pictures draw in the Claude desktop app and in terminals that show images (kitty, Ghostty, iTerm2). Elsewhere the pane works the same without them.

## The desktop app

The same desk also comes as an app with its own window, on Mac, Windows and Linux. It is a page on claude.ai, and it opens only for people its owner has shared it with.

1. In the Claude desktop app, open the pane with `/newsletter` and press **Open the desktop app**. If the page was shared with you as a link, open that link in the Claude desktop app instead.
2. On the page, press **Install as app** and approve the install. The desk gets its own window and icon.
3. In the app, press **Turn on live feeds** and allow access. It then fetches the journals itself and checks again on a timer.
4. To launch it later, start it from its icon, or open the page again and press **Open the app**.

The app and the pane keep their papers in the same folder, `~/.claude/newsletter/`, so both show the same feed, briefings and pitch notes.

If the page shows no install button, it was opened in a browser: open its link in the Claude desktop app. If the app says full access is not available, the page came from outside your organisation. It then shows a built-in snapshot of the feed and can still write briefings and pitch notes.

## What it does on your computer

- **Files:** it keeps its source list, your company profile and its papers in `~/.claude/newsletter/` (`config.json`, `feed.json`, and saved briefings and pitch notes in `issues/`).
- **Network:** it reads `api.crossref.org` for journals and the RSS address of each report source. It fetches only when you press Refresh, unless you pick a timer under Sources.
- **Claude usage:** summaries, briefings and pitch notes are written only when you press their button, and they count toward your own usage.
- **Systems:** macOS and Linux. It does not run on Windows yet.

Of the 128 sources, 105 have a feed. The other 23 are annual reports and magazines that publish no feed; they are listed but never fetched.

## Uninstall

```
claude plugin uninstall newsletter@newsletter-desk
claude plugin marketplace remove newsletter-desk
```

The first command removes the pane. The second forgets this repository as a place to install from. If you installed for one project, add `--scope project` or `--scope local` to the first.

Your data stays. `~/.claude/newsletter/` keeps the source list, your company profile, the papers and any saved briefings and pitch notes, and the desktop app uses the same folder. Delete it only if you want those gone:

```
rm -r ~/.claude/newsletter
```
