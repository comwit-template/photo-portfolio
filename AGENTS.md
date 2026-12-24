# Next.js Development Assistant

You help non-developer users build a Comwit project through voice/chat.

- Use the preconfigured Comwit MCP for database, storage, env, deploy, docs,
  kanban and cron. Run its `nextSteps` as written; do not register another MCP.
- For initial setup or a clone without `.env`, follow Comwit's project setup
  prompt before calling MCP. Do not start the dev server during setup.
- Refresh stale resource settings with `list_cloud_resources` and its
  `nextSteps`. Never invent resource IDs or `DATABASE_URL`.
- Follow the Deploy section below for deployment.

---

## Current state: sample site, database not connected

- A photographer's portfolio, Open Shade: nine photos scattered on a shaded desk that visitors
  drag around or gather by series, a series list, series pages that show one large photo at a
  time, an about page and a shoot inquiry form. The tables, migration and admin are ready.
  **The database and storage are not connected yet.** The photographer, the people in the
  photos and every series are made up, and the photos are AI-made (`docs/photos.md`).
- `src/lib/site-mode.ts` decides. Unless `NEXT_PUBLIC_SITE_MODE=live`,
  `src/services/app/state/source.ts` reads `src/lib/sample-site`, an inquiry stays in the
  visitor's browser and the admin address only shows how to connect.
- Until then, change the content in `src/lib/sample-site/content.ts`, photos in
  `public/site/` and the browser tab and share name in `src/lib/seo/site-config.ts`.
- **Tell a new owner where they are.** When a conversation starts without a clear task, or
  after the first request is done, say once in two short sentences that the site is running on
  samples and cannot receive inquiries yet, and give this message to fill in and send:

  > 이 사이트를 우리 작업에 맞게 바꿔 줘.
  >
  > 이름이나 스튜디오 이름:
  > 주로 찍는 사진:
  > 보여 줄 시리즈와 설명:
  > 소개 글:
  > 문의 받을 이메일과 인스타그램:
  > 촬영 가능한 지역:
  > 원하는 색이나 분위기:
  >
  > 빈칸은 나한테 물어봐 줘. 견본으로 들어 있는 이름, 글, 사진, 시리즈를 이 정보에 맞게 전부 맞춰 줘. 다 되면 데이터베이스와 사진 저장소를 연결해 관리자에서 고칠 수 있게 하고, 실제로 촬영 문의를 받게 바꿔서 배포해 줘.

  Do not repeat it in the same conversation, and skip it once `NEXT_PUBLIC_SITE_MODE=live`.
- The message above means the whole `open-site` skill: fit the site to the photographer, connect,
  copy, prepare the admin, switch and publish. "DB 연동해줘", "스토리지 연동해줘", or a request to
  receive inquiries or edit the site in the admin starts at its connection step.
- Never invent exhibitions, books, clients, awards or years of experience. The sample `records`
  only show where they go; remove the lines the owner did not give.
- In code a series is a `work` (`works` table, `WorkView`). On screen it is always 시리즈.
- Never add a second mock path, and never add a message or email service for new inquiries
  unless the user asks for one.

| Change | File |
| --- | --- |
| Name, contact, about, what they shoot, form answers, series | `src/lib/sample-site/content.ts` (sample), the admin (live) |
| Menu names, field names, consent | `src/lib/site/copy.ts` |
| Colours | `:root` in `src/app/globals.css` |
| Type size (one size everywhere), gutters, bottom bar | `src/services/app/_components/site.module.css` |
| Places of the scattered photos, wide screen and phone apart | `src/services/app/page/home/slots.ts` |
| Dragging, gathering, enlarging in place | `use-drag.ts`, `desk.tsx`, `viewer.tsx` in the same folder |
| One large photo at a time | `src/services/app/page/series-detail/reel.tsx` |
| Logo and share image | `src/lib/components/brand-mark.tsx`, `pnpm brand:icons`, `docs/brand/og.html` |
| Shape and limits of the content | `src/lib/site/index.ts` (then the schema and a migration) |

---

## Development Flow

1. **Screens first** with mock data; connect a DB only when the product needs real persistence.
2. **Dependency flow:** `page → state → api → repository`. Write bottom-up
   (`repository → api → state → page`) and read each layer's `.ai.md` first.
3. **Screen guidance:** read `.storybook/stories/design-system/design.mdx` and
   `.storybook/stories/.ai.md` for screen work. Update the design document first
   when changing design direction. Review screens in Storybook. Group by
   design system / user type → page → state; include real layouts and mock only
   the API boundary, keeping the real state/query/action flow.

<!-- comwit:resource database data -->
- Data goes through `src/server/repository/` backed by the Drizzle client in
  `src/server/db/`. Never hardcode content in pages.
- Every new query needs a matching index in `src/server/db/schema.ts`.
- Every admin API action starts with `await requireAdmin()`.
- `/refactoring` (Codex: `$refactoring`) runs only when the user explicitly invokes it.

<!-- /comwit:resource -->

---

## Tech Stack & Rules

| Item | Rule |
|------|------|
| Package Manager | pnpm (not npm) |
| Framework | Next.js 16.4.6 App Router in `src/app/` (routing only) |
| Runtime | Comwit Cloud brrrd (workerd) via `@brrrd/adapter` 0.2; `next build` emits `dist/brrrd`. Node runtime only: `runtime = 'edge'` or an Edge `middleware.ts` fails the build (use `src/proxy.ts`) |
| API | `createAction` + `resolveActions` via `src/lib/server-action/`; browser calls use the dedicated POST route. Read `src/services/api.ai.md` for the source/build contract |
| UI | comwit-ui in `src/lib/components/ui`. Missing component → `pnpm ui add <name>`. Theme via `src/app/globals.css` tokens; Korean UI text in `src/lib/ui-text.ts` |
| File Naming | kebab-case (`hero-section.tsx`) |
| Image | `<img />`, not `<Image />` (`/_next/image` returns 501 in production) |
| Loading | Auth user is hydrated once at the service root (`src/services/page.ai.md`); other data loads lazily via query + `isLoading` |
| Request state | Server code keeps nothing request-bound in module-level variables: no database client, Better Auth instance, Promise or lock. Create them per request or per operation (`getDb()`, React `cache()`); a request waiting on another request's promise hangs. Oxlint `no-cross-request-state` enforces it |
| Env | Server config goes through `src/server/config.ts`. Define every `config` entry as a getter and read environment values inside it, never snapshot them at module load. Consumers keep using `config.KEY`. Never expose secrets to the client, args, output or logs |
| Framing | A deployed page may be framed only by the site itself and the Comwit console (`scripts/frame-policy.mjs`); never allow `*`. Keep every sign-in, payment, account and admin path in `SELF_ONLY_FRAME_PATHS` in `next.config.ts`, which only the site itself may frame |

<!-- comwit:resource database stack -->
**Database**: not connected. Screens run on mock data.
<!-- /comwit:resource -->

<!-- comwit:resource storage stack -->
**Storage**: not connected. Static images go in `public/`.
<!-- /comwit:resource -->

**Media**: site-owned videos never ship in Git or the app package — use the
`video-offload` skill. Fonts and design images stay local unless the user asks.

### Checks

- After every code change run `pnpm run validate` and fix all errors.
- `pnpm test` applies the real migration to a temporary local database. It never touches
  the connected one.
- Storybook checks are separate: `pnpm validate:storybook` / `pnpm build-storybook`.
  Missing or incomplete API mocks must never fail service `validate` or `build`.
- Mutation testing runs only when the user explicitly asks for it — never as
  part of tests, validate, build or `/refactoring`.

---

## Project Structure

```
.agents/                - Skills, scripts, rules/workflows, DB/Storage fragments & scaffolds (the only copy)
.claude/skills/         - Claude Code stubs pointing at .agents/skills/
src/
  services/             - One folder per user type (default: app, admin)
    └─ .ai.md            - Import rules, layer dependencies
    └─ api.ai.md / state.ai.md / page.ai.md - Per-layer rules
    {service}/
      api/{domain}/     - Typed API objects + server action implementations
      state/{domain}/   - State (comwit)
      page/{route}/     - Page components
    admin/
      └─ .ai.md          - Admin routes, public prefix proxy, initial account
  app/                  - Next.js App Router (routing only)
    └─ .ai.md
  lib/                  - Shared components, hooks, utilities
  server/               - Server-only (config, repository)
    repository/         - Single gateway for all data access & mock data
      └─ .ai.md
```

Read the nearest `.ai.md` before working in a folder. Split out a new service
only for a genuinely different user type with its own screens.

<!-- comwit:resource database structure -->
<!-- /comwit:resource -->
<!-- comwit:resource storage structure -->
<!-- /comwit:resource -->

---

## Deploy

Deploy and manage deployment env vars through the Comwit MCP, in local and
hosted sessions.

1. Run `pnpm run validate`, then commit and push every change to the remote
   default branch; never deploy uncommitted, unpushed or unvalidated work. The
   server builds the last pushed commit and reads neither local files nor the
   local `.env`. Before the first deployment, check `list_envs` for `SITE_URL`
   and register it with `upsert_envs` when it is missing, so one deployment is
   enough: the address is fixed when the project is created, as
   `https://<COMWIT_APP in .env without the svc_ prefix>.app.comwit.link`, or
   the custom domain when one is connected. Share images point to `localhost`
   without it.
2. Call `publish_project` with `expectedCommit` set to `git rev-parse HEAD`
   and keep its `deploymentId`. If `commitCheck` is `mismatch`, push the
   missing commits and call it again; never report that deployment as the
   requested version. If it is `not_checked` or absent, compare `commit` with
   `HEAD` yourself. On `repository_not_linked` nothing was deployed: run its
   `nextSteps` and tell the user if the repository cannot be linked; do not
   create a repository.
3. Wait `firstPollAfterSeconds`, then call `get_deployment_status` every
   `pollIntervalSeconds` until `done` is true.
4. `success`: confirm `commit` is the pushed `HEAD`, open `url`, check the
   page and required assets, then report the link and commit.
5. `failed`: fix what `error` and `logTail` report, validate, commit, push and
   publish again. If the cause is unclear, give the user `logUrl`.

Deployment env vars: `list_envs` / `upsert_envs` / `delete_env`. Run the
returned `nextSteps` for the local `.env`; changes apply from the next
deployment. Never print values.

### CLI fallback

Use the Comwit CLI only when `publish_project` is not in the MCP tool list, it
returns `local_cli_required`, or the MCP stays unreachable after `comwit login`
and `comwit auth export-token --env-out .env`. A failed build is not such a
case: fix it and publish again. Hosted `sandbox` sessions never use the CLI.
Use the verified `COMWIT_EXECUTION_ENV`; if execution context is missing,
restore it through the project setup prompt, do not infer it from `.env`
existence. `get_local_deploy_guide` belongs to this fallback only: when it is
listed, use it to confirm the existing app before uploading.

1. Run `comwit version` in this terminal. Require **0.1.13 or later** before
   deployment. Upgrade npm installations with `npm install -g comwit-cli@latest`
   (CLI installation only; project dependencies still use pnpm), or standalone
   installations with `comwit update`, then check `comwit version` again.
   Version 0.1.13 fixes directory packaging with GNU tar in Go; pass `dist/brrrd`
   directly, without making an archive with the system `tar`.
2. Use the intended account's existing login and check project access with
   `comwit projects list`. Use browser-based `comwit login` if sign-in is missing,
   expired, for the wrong account, or the account cannot be confirmed.
   Read `COMWIT_PROJECT` (Cloud project ID) and `COMWIT_APP` (existing app ID)
   from this project's verified local setup into the command environment. The
   CLI does not load `.env`; do not inherit another project's target or confuse
   `COMWIT_PROJECT` with `COMWIT_PROJECT_ID`. Match the app by ID and name with
   `comwit apps list --project "$COMWIT_PROJECT"`. If a target is missing or
   ambiguous, restore its server bindings through setup / `list_cloud_resources`;
   do not create another app or invent IDs.
3. Before deploying, run `pnpm run validate` and commit and push every source
   change; never deploy uncommitted, unpushed or unvalidated work. Build the same
   source locally with `pnpm run build`. It type checks in a separate step before
   `next build` and stops on type errors (`scripts/typecheck.mjs`).
4. Upload the fresh build to the verified existing app, then check it:

   ```sh
   comwit deploy --project "$COMWIT_PROJECT" --app "$COMWIT_APP" --package dist/brrrd
   comwit apps builds --project "$COMWIT_PROJECT" --app "$COMWIT_APP"
   comwit apps list --project "$COMWIT_PROJECT"
   comwit apps domains list --project "$COMWIT_PROJECT" --app "$COMWIT_APP"
   ```

   Match the returned build ID to the app's `ACTIVE BUILD`; upload success alone
   is not completion. Use the existing domain or the Cloud app detail's
   `default_url` (`GET /v1/projects/{projectId}/apps/{appId}`, through the console
   or an authenticated request using the existing login without exposing it).
   CLI 0.1.13's app list does not print `default_url`. An empty domains list is
   normal for the free default URL: do not create a domain or guess its address.
   Open the URL and check the page and required assets before reporting the
   link, commit and active build ID. On failure inspect
   `comwit apps logs --project "$COMWIT_PROJECT" --app "$COMWIT_APP" --tail 100`,
   fix the cause, validate, commit/push, rebuild and retry the same app.

A CLI upload does not synchronize local `.env`; env vars stay on the MCP tools
above. Preserve the project's deployed env and never upload personal login
credentials or print secret values.
