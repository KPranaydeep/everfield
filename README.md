# Everfield

A self-contained birthday journal for discovering hobbies, choosing priorities and checking actual results. It runs in a modern browser. No API keys or online accounts are needed to use it.

## Open Everfield

[Open the journal](https://kpranaydeep.github.io/everfield/). For a fresh journal, choose your passphrase and weekly time budget. You can also import an existing Everfield backup.

## Hosting

The public site uses static files from the root of the `gh-pages` branch. The matching build is in `docs/` on main. To update the site, copy the contents of that directory into the publishing branch and keep its `.nojekyll` file. GitHub Pages also supports publishing directly from main and `/docs` if you select that option in Settings → Pages.

All files in this project can be public. Never add personal backups or exported journals to the repository.

## First use

Choose a unique passphrase with at least 12 characters. To move a previous journal, export JSON from the old journal and choose Import an Everfield backup on the welcome screen. Encrypted files use the original passphrase. A plain JSON import prompts you to create a new one.

Wait until the screen says Ready offline on this device. In Android Chrome choose the menu, then Add to Home screen or Install and create shortcut. Install if offered. A shortcut works too. Open it once while online and check your journal before relying on offline access.

## Protect your journal

Your passphrase unlocks the encrypted data in this browser. It is never sent to a server. There is no account recovery. Save the passphrase in your password manager. Tap the padlock when finished. The journal also tries to lock after five minutes in the background. Unsaved form changes may be lost.

Each browser has its own storage. Use Data & backups → Save encrypted backup after important edits and before changing devices. Import the latest encrypted JSON file to transfer it. Importing replaces the destination journal after confirmation. Clearing site data can erase your copy. Model briefs and calendar files exported separately are readable.

## Maintain or move the site

Use Node.js 24 with npm. Run npm ci, npm run build and npm test. Commit the updated docs directory. To migrate, copy the static contents of docs to any HTTPS web host, then import your last backup. The local development command is npm run dev.
