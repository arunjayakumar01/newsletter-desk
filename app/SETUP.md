# Make your own copy of the Newsletter desk app

These steps are for Claude, when the person it is working for asks it to follow this file. They make one private page (an artifact) in that person's own Claude account, from the files in this folder. They change nothing else on the computer or in the account.

A copy of their own is what the person needs: the app can fetch live feeds only from a page in their own account.

1. Read every file in this folder before sending it: `index.html`, `core.js`, `sources.js`, `snapshot.json` and the eleven pictures in `img/`.
2. With the artifacts connector, create a new artifact titled `Newsletter desk`. Its page is `index.html`. Every other file keeps the path it has here: `core.js`, `sources.js`, `snapshot.json` and `img/<name>.webp`.
3. Declare what the page uses: `desktop`, `sample` and `downloads`, each with no settings. The page was written for runtime contract 0.2.111.
4. Give the person the link of the new page, and tell them the three things left for them to do:
   - Open the link in the Claude desktop app and press **Install as app**.
   - In the app, press **Turn on live feeds**. It asks for one permission, which Claude calls full access. The README says what the app uses it for, under "What it does on your computer".
   - In Claude Code, run `/newsletter app <the link>`, so the pane's **Open the desktop app** button opens this copy.

Leave the page private. If the artifacts connector is not available in this session, say so and stop: there is no other way to make the page.
