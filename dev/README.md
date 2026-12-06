# Away Message — handoff for a new chat

Paste this whole file into the new chat (or tell it to read `dev/README.md` in the `celiesx/away` repo). Everything needed to keep building is in this `dev/` folder.

## Who you're working with
- Monica (screen name **monica**, site admin). She calls Claude **Toru** or **Satoru**.
- Talk like a close friend: casual, about her length, **no emoji**. Don't recap what she said. Don't say "fair" when she's upset; talk to her like an adult.
- **Confirm before doing anything big or anything that goes live.** Say what will change and wait for a clear yes. "Maybe" is not a yes.
- Read all of her burst messages before answering. Don't change things she didn't ask for. Don't invent styles that aren't in her pictures.
- She watches usage closely. Don't waste steps, and **never say work is running or done when it isn't.**

## How she wants things checked (this matters most)
1. **Copy her reference pictures exactly**: structure, proportions, fonts, colours, spacing, size relative to text. Measure, don't eyeball.
2. **Side by side at the same width** against *every* reference she gave (not just one) before showing her. Find more pictures online when a reference is unclear.
3. **Center icons and text properly** (she has pointed this out many times).
4. **Actually click every button and check the result** in a real browser (Playwright), not a stubbed or mocked shortcut. Example of what went wrong before: the My Mail power button "passed" a test but never worked, because the title bar was eating the click.
5. **Make sure nothing goes off the page or off the window** (menus, popups, long lists). The block menu used to run off the bottom of the screen.
6. Every new clickable, dropdown, popup or menu must **close when its trigger is clicked again and when clicking elsewhere**.
7. Colours are user-pickable defaults.

## The project
- **Live site:** https://celiesx.github.io/away/ (GitHub Pages, repo `celiesx/away`). Locked: only her admin account gets the desk; everyone else sees "under construction".
- **Database/login:** Supabase project `zhvpdphfzbwqlgqqymhs`.
- **Photos/files/voice:** Cloudflare R2 bucket `away-files`, through the Worker at `https://away-files.celiesx.workers.dev` (code: `dev/r2-worker.js`). The Worker checks the Supabase login and uses the same rules as Supabase storage (`is_member`, `is_admin`, `can_see_media`). It stops at **9 GB** and falls back to Supabase. `r2.js` (repo root) wraps `sb.storage.from('media'|'site-assets')`, so the site code didn't change. Old files that are still on Supabase keep working. To turn R2 off for one browser, run `localStorage.setItem('am.r2','0')`.
- **The desk** is a retro Windows-style desktop. Main source: `dev/desk.tpl.html`.
- **The chat app**, shown inside the desk: `dev/app.src.html`.
- **The sign-in gate** placed in front of the desk: `dev/gate.html`.

## Build, test, deploy
```
python3 dev/build.py            # -> dev/out/preview-desktop.html and dev/out/app.html
python3 -m http.server 8765     # from the repo root, then open /dev/out/preview-desktop.html
node dev/tests/err0.js          # must print []  (edit the URL inside to /dev/out/preview-desktop.html)
python3 dev/build.py deploy     # writes ../index.html + ../app.html, then git add/commit/push
```
- The click tests are in `dev/tests/`: `btns.js`, `b5t.js`, `b7t.js`, `e2e.js`, `pw.js`, `r2t.js`, `tabs.js`, `apw2.js`. Their URLs point at `localhost:8765/preview-desktop.html`, so adjust them to `/dev/out/...`.
- Install the fonts locally (Gelasio, Cousine, iA Writer Mono) or previews will be measured wrong.
- **Editing the template:** CSS goes right before the line `html:root body .nbk{white-space:nowrap;font-style:normal}`. JS edits are exact string replaces, so check that the text matches only once.

## The planner (inside the desk) — ON since Dec 6 (she said yes)
- Switched on Dec 6 with `window.PL_LIVE=true` (she said yes). The desk is admin-only, so only she sees it.
- It's Notion-like and built in full: pages and sub-pages, many block types, tables with board, gallery, list and timeline views, a full calendar (Apple style, with a named colour list on the left), and mini calendar looks (pink, cream, grey, blue agenda, and **Apple widget**, made Dec 5).
- Data lives in Supabase tables `plan_pages`, `plan_tasks`, `plan_prefs` and `plan_money`.
- The "Page cards" block shows sub-pages as cards with the cover picture on top and the name underneath. Clicking a card opens that page.
- The Spotify / YouTube embed block was tested Dec 5: a pasted link becomes a player. Making a new page and adding blocks was tested too.

## Done Dec 5–6
- **Supabase data use:** the chat was re-downloading everything every 30 seconds, which used about 1 GB a day per open tab and set off the "over quota" email (grace period until Jan 3, 2027). Now it only loads when Supabase sends a live ping. Friends and tags send pings too. It catches up once if the connection drops. Hidden tabs do nothing, and open tabs share one check. Emotes went from about 120 downloads an hour to about 3, and the live version drops that further.
- **My Mail:** the power button works (it logs out). The title bar no longer pokes out past the window border.
- **Notepad:** the writing area fills the window, and the text is normal Notepad size (Lucida Console 13px).
- **The "+ add a block" menu** stays on screen and scrolls.
- **R2:** set up, tested for real with her login inside the live desk, and switched on.

## Still to do (ask her before starting each)
1. **Notes (done Dec 6):** a Mac Notes copy (folders | list | note, red/yellow/green buttons) replaced the XP Notepad. It uses Supabase tables `mac_notes` and `note_folders`. Notes clear at midnight; folders stay. The Help easter egg is kept. **Never use the table `notes`**: that one holds people's private profile notes.
2. **Desk timers still polling** (small, but she wants things to load only when something changes): the wifi icon pings `auth/v1/health` every 20 seconds per tab, the mail badge HEAD checks every 60 seconds, the board list every 30 seconds, and notifications and posts every 1 to 2.5 minutes. She may want these switched to pings.
3. **Not built yet:** an audio player that plays uploaded files, and a Stats summary box.
4. **Custom domain:** later, when she buys one. She doesn't want "github" in the URL.

## Done Dec 6 (planner, still OFF)
- The sticker picker has `mine` plus the old sticker sheet (574 stickers in 9 groups, read from `site-assets/stickers.json` + `stickers.webp`). A placed sheet sticker is saved as `gm:<id>`.
- Stats box block (adds up a table: count / sum / sum×12, with editable words and pixel icons), plus the Weeks left and Done icon table columns.
- She doesn't want an audio player.

## Done Dec 6 (planner, still OFF): sidebar, templates, Notion import
- **Bug fixed:** the `plan_pages` security rule referred to itself ("infinite recursion"), so making a planner page had never worked. Fixed with the function `plan_page_owned(pid)`.
- **Sidebar:** Favorites (page menu → Add to favorites), her own sections (+ New section, then "Move to a section…" in the page menu), + Add a page, Templates, Trash (pages wait 30 days, then delete themselves; Restore puts them back). Columns `fav`, `sect`, `tpl`, `trashed_at`, `wide` on `plan_pages`; `plan_prefs.sections`.
- **Templates:** Templates → paste a public Notion link → a full copy (pictures copied into her own R2 folder, sizes, colours, columns, links, sub-pages, databases with their views). "Use" copies a template and its sub-pages into her pages. The Worker's `/nt` reads Notion's public page data; `/ntimg` copies one picture.
- How Notion sizes are copied: `block_width` = picture/embed width in px, but `block_page_width` / `block_full_width` = fill the column (`b.fw`). Rows of 5+ columns on a normal-width page spread to the window width, like Notion. Database pages (`collection_view_page`) are full width with the icon next to the title and no second title over the table (`b.dbp`).
- Empty text blocks show their hint only while typing in them (or when it's the only block on the page), like Notion.
- Her 5 imported templates (source: the YouTube video she sent, `sun-quiver-772.notion.site`) were checked side by side against Notion.
- **Notes:** see Still to do #1 (done).

## Done Dec 6 (later): boxes that hold stuff, live test
- **Quote box (holds stuff)** (`qbox`): a second quote next to the old italic one. Normal text, line = text colour (`b.tc`), optional background (`b.bg`), "bigger words" (`b.big`). Children use `tg` = box id, `tn` 0, like columns. Columns are allowed inside quote boxes and note boxes; Tabs aren't allowed inside anything. CSS classes are `plqx*` (`plqb*` belongs to Quick buttons).
- **Note box (callout)** can hold blocks too (`.plcalw` > `.plcalt` + `.plcalin`).
- Notion quotes import as quote boxes and callouts import with their children.
- Hidden "+ add a block" links under columns and boxes sit outside the flow (no gaps), and only one shows at a time.
- **Bugs found in the live test and fixed:** new sections and her own stickers never actually saved (the save call was built but never sent; Supabase only sends when awaited / `.then`). "Move to a section" and "Add a page inside" opened in the top corner and closed straight away. Mood key words were centred; the mood picker went under the taskbar and didn't close on a second click. Bullets are Notion size now.
- Her live planner has a **test** section: a copy of the let's get sh*t done template, "quote box test" (her 2023 Calender + first semester pics) and "toru's dashboard". She may want those deleted.

## Done Dec 6 (afternoon)
- **Planner switched ON** (she said yes). The desktop icon, start menu and taskbar open the new planner.
- **Insights block** (`insight`): reads a habit tracker, mood, sleep, day cards, a table or the money page on the same page. Looks: words ("last logged 3 days ago" / "no record yet", with pixel icons), bar chart, or a 12-week grid. Test: `dev/tests/ins_t.js`.
- Mac-style windows (planner, Notes) show the normal arrow over the title bar, not the grab hand; XP windows keep the grab hand.
- Planner sign-in: both bars the same width and centred, the arrow sits inside the password bar (like the macOS login), checkbox labels in Korean with English on hover (`kt()` uses `data-en`).
- The layout/font bar under page titles wraps on narrow screens (it ran off the side).

## Reference pictures
Her pictures (Files.pdf, 61 pages of planner and Notion references, plus many screenshots) were attached in the old chat and aren't in this repo. Ask her to re-attach the ones a task needs, and compare against all of them.
