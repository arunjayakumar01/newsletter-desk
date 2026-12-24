# Newsletter desk

A pane for Claude Code that keeps up with research journals. It fetches the newest papers from 128 journal and report sources in ten sectors (agriculture, livestock, banking, insurance, energy, marine, defence, mobility and transportation, climate change, climate finance), under a cover picture for each sector. When you press the button for it, Claude writes a two-sentence summary of a paper, a one-page briefing of a sector, or a pitch note: the papers that open a sales conversation for your company.

## Install

Newsletter desk is a mod for Claude Code. It runs in Claude Code in a terminal and in the Code tab of the Claude desktop app. Pasting an install line into the desktop app's prompt box does not install it.

**In a terminal.** Open Terminal, not Claude's prompt box, and run these two lines:

```
claude plugin marketplace add arunjayakumar01/newsletter-desk
claude plugin install newsletter@newsletter-desk
```

Then start a new Claude Code session, in the terminal or in the desktop app's Code tab, and type `/newsletter`.

If the terminal answers `command not found`, Claude Code is not on this computer yet: [install it](https://claude.com/claude-code) first, or use the desktop app steps below.

**In the Claude desktop app.** `/plugin` does not run there. Click **+** next to the prompt box, then **Plugins**, then **Add marketplace** with `arunjayakumar01/newsletter-desk`, then **Add plugin**.

**At the prompt of a Claude Code terminal session**, one line does the same:

```
/plugin install newsletter --marketplace arunjayakumar01/newsletter-desk
```

Answer `y` to add the marketplace, then pick a scope. The user scope is listed first; Enter takes it.

It needs a recent Claude Code. It was checked on 2.1.352 and 2.1.353. On 2.1.282 the pane opens blank: run `claude update` and start a new session.

To move to a newer version later, run both of these in a terminal, in this order, then start a new session:

```
claude plugin marketplace update newsletter-desk
claude plugin update newsletter@newsletter-desk
```

`claude plugin update` on its own answers that the plugin is already at the latest version and changes nothing. Versions before 0.3.0 had an **Open the desktop app** button that opens as not found for everyone but the author; updating removes it.

## Use

`/newsletter` opens the pane. `/newsletter refresh` opens it and fetches at once. `/newsletter app <link>` saves the link of your own desktop app page, as the next section describes.

- **Refresh** fetches every switched-on source that has a feed. The first pass asks each source in turn and can take a few minutes. After that, one request covers every journal already in the feed, so a pass is much shorter.
- **Brief me** writes a briefing from the 40 newest papers in the chosen sector. You can copy it as Markdown or save it as a file.
- **Pitch** reads the same papers for sales openings: who to approach, what to offer, a first piece of paid work and a line to open with. It writes for the company saved at the foot of that screen, which starts as mistEO's profile. Put your own company's name and what it sells there first. A lead in a pitch note is a kind of buyer to look for, not a checked contact.
- **Sources** switches sources on and off, sets a timer for fetching, and adds your own source by ISSN or RSS address.

The cover pictures draw in the Claude desktop app and in terminals that show images (kitty, Ghostty, iTerm2). Elsewhere the pane works the same without them.

## The desktop app

The same desk also comes as an app with its own window. The app is a page kept in your own Claude account, and you make your copy once from the `app` folder of this repository. It has to be your own copy: Claude lets an app fetch live feeds only from a page in your own account.

1. In a Claude Code session, in the Claude desktop app's Code tab or in a terminal, say:

   ```
   Clone https://github.com/arunjayakumar01/newsletter-desk into a new folder inside this one and follow its app/SETUP.md to make my own copy of the Newsletter desk app.
   ```

   Claude creates a private page in your account and gives you its link.
2. Open that link in the Claude desktop app, press **Install as app** and approve the install. The desk gets its own window and icon.
3. In the app, press **Turn on live feeds** and allow the one permission it asks for, which Claude calls full access. It is the only permission that covers files and programs. The app uses it to keep its files in `~/.claude/newsletter/`, to run `curl` to fetch the feeds, and to run Claude Code if you choose that in Settings. It then fetches the journals itself and checks again on a timer while its window is open.
4. In Claude Code, run `/newsletter app <your link>` once. The pane then shows **Open the desktop app**, which opens your copy.
5. To launch the app later, start it from its icon, or open the page again and press **Open the app**.

The app and the pane keep their papers in the same folder, `~/.claude/newsletter/`, so both show the same feed, briefings and pitch notes.

If the page shows no install button, it was opened in a browser: open its link in the Claude desktop app. If someone sends you the link of their page and it opens as not found, or the app says full access is not available, that page belongs to their account: make your own copy with step 1.

## What it does on your computer

- **Files:** it keeps its source list, your company profile and its papers in `~/.claude/newsletter/` (`config.json`, `feed.json`, and saved briefings and pitch notes in `issues/`).
- **Network:** it reads `api.crossref.org` for journals and the RSS address of each report source. It fetches only when you press Refresh, unless you pick a timer under Sources.
- **Claude usage:** summaries, briefings and pitch notes are written only when you press their button, and they count toward your own usage.
- **Systems:** the pane runs on macOS and Linux, and not on Windows yet. Claude installs the desktop app on Mac, Windows and Linux; this one has been run on a Mac only.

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
