---
name: open-site
description: Turn the sample photographer portfolio into the owner's own site. Fits the name, logo text, colors, copy, series, photos, about text, contact details, tab titles and share image to the photographer, connects database and storage, copies the series, details and photos into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their details, asks to fit the site to their work, connect a database or storage, edit the site in the admin, receive real inquiries, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an inquiry
stays in the visitor's own browser. This skill makes that sample the owner's site, then
moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with their details, or "우리 작업에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new series (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still says
   Open Shade or a placeholder (`0000 전시 이름, 장소`). If the site is already live, change it in the admin instead of
   the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   the footer details (대표, 사업자등록번호, 주소), the photos of each series, one wide photo of them
   or their work for the about page, exhibitions, books and clients if they want them shown, how
   long inquiries are kept, and the admin login email and password (step 9). Do not ask again for what was given. If the owner says to decide or leaves something
   open, keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the site to the photographer.** Change every place in the table below, then open the home
   (scattered, gathered and one photo enlarged), `/series`, one series, `/about` and `/contact`
   at 1440px and 390px. `grep -rniE "open ?shade|오픈 ?셰이드" src public docs/brand` must find
   nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the site
   copied in, and switched to receive real inquiries at the end. The setup message or a request
   to connect is the approval for the remaining steps, migration included: go on without asking
   again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the site.** Run `pnpm seed:site`. It uploads every photo in two sizes and registers
   the series in the same order, the name and contact details, about page and form answers.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one series and the inquiry form with what you
    checked in step 3 (or the sample). Send one test inquiry with a photo, find it in the admin,
    then delete it. Run `pnpm run validate` and `pnpm test`, commit, push, publish and open the
    live site.

## What to change for the photographer

Use only what the owner gave. Never invent exhibitions, books, clients, awards or years of
experience; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, email, phone, Instagram, area, business number, address | `company` in `src/lib/sample-site/content.ts`. The bottom bar and footer follow it. Phone, Instagram and area may be empty and then disappear. |
| The sentence on the first screen | `hero` in the same file |
| About text, what they shoot, exhibitions and books, form answers, contact message | `about`, `choices`, `contact` in the same file. `services` are also the answers of the inquiry form. Empty `records: []` until the owner gives real lines. |
| Series | `samples` in the same file, in the order they should appear. `size` is the usual pixel size, a second value in `shots` is for a photo of another size, `home` lists the photos that lie on the first screen (nine in total work best, with different shapes from different series). Remove the made-up series; do not mix them with real ones. |
| Photos | Put originals in `{series id}/{1,2,3…}.png` and `about/{wide,tall}.png` and run `node scripts/photos.mjs <folder>`. Photos are never cropped. The sizes in `content.ts` must match the files (a test checks). The wide about photo also needs a portrait `tall` for phones. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Where the nine photos lie | `src/services/app/page/home/slots.ts`, wide screen and phone apart. Look at both after changing the photos. |
| Tab title, search and share text | `src/lib/seo/site-config.ts` |
| Colors | The `:root` block at the top of `src/app/globals.css`, `themeColor` in `src/app/layout.tsx` and `src/app/manifest.ts`. Keep text contrast at 4.5:1 or more. |
| Type size | `--type` in `src/services/app/_components/site.module.css`. Every text on the site is this one size. |
| Mark in the admin, favicon, app icon | `src/lib/components/brand-mark.tsx`, `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |
| Privacy consent | `consent` in `src/lib/site/copy.ts`: how long inquiries are kept |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any series is registered. |
| "아직 사이트 정보를 넣지 않았어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| A rerun did not change something | Intended: saved details and existing series are never overwritten, and deleted series stay deleted. Edit them in the admin. |
| An inquiry arrives without photos | The inquiry is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked. Give the full admin address and say where things
  are: 문의 for inquiries, 시리즈 for photos, their order and which ones lie on the first screen, 정보와 화면
  for everything else.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- Sample series that are still there are AI-made photos of made-up people. Replace or hide them
  before customers visit.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
