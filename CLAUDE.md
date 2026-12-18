# CLAUDE.md — Working on this repository

Lifemanager is a personal **life-management** platform: tasks, projects, todo-lists,
people/CRM, finances, assets, documents, and **AI-assisted planning**. FastAPI (async
SQLAlchemy) backend + React (Vite, Persian/RTL) frontend. `main` auto-deploys to Render.
Treat every change as a production change.

## Non-negotiable rules

1. **Read `experiences/` first.** Each file there encodes an already-solved engineering
   challenge in a reusable, project-agnostic form. They are binding context — apply them
   instead of re-discovering the same pitfalls. The `experiences/README.md` defines the
   required file format (YAML frontmatter + the mandatory "How to Apply Elsewhere" section).
2. **Never delete a capability** (endpoint, page, button, route, model, fallback path).
   Quarantine instead and record it in `docs/overhaul/REMOVAL_CANDIDATES.md`. Deletion
   requires the owner's explicit approval. (See `app/routes/auth_google.py` — intentionally
   unmounted but kept, the canonical "quarantine not delete" example.)
3. **Behaviour-preserving changes by default.** Large modules (`council`-style files such as
   `notification_service.py`, `self_improvement_service.py`, `ai.py`) are split carefully and
   one concern at a time. When you change data shape or auth scope, keep the old path working
   (dual-mount / flag / fill-empty migration), the way the AI router is dual-mounted at `/ai`
   and `/api/ai`, and the way Render's free-tier startup runs idempotent `ADD COLUMN IF NOT
   EXISTS` migrations next to alembic.
4. **Verify before merging:** `python -m pytest tests/ -q` and `cd frontend && npm run build`
   must both be green. Both are the merge gate; run them locally before every merge.
5. **Append every finding / change / revert to `docs/overhaul/AUDIT_LOG.md`.** Newest entry at
   the end, dated, typed (`FINDING|DECISION|CHANGE|REVERT|PROPOSAL`).

## Owner standing directives & current focus

- **Documentation workflow (owner's explicit, standing instruction — this is rules 1 & 5, not
  optional):** keep the docs live **after EVERY task**. Append what you did/found to
  `docs/overhaul/AUDIT_LOG.md`, and record any reusable lesson/challenge in `experiences/`
  (kebab-case `{topic-slug}.md`, per its README — **merge, don't replace**: if a
  `topic_canonical` already exists, append a `## Update YYYY-MM-DD` section). A valuable
  decision/analysis report goes in `docs/decisions/` (root `decision_*.md` is gitignored).
  You should not need to be told to document — do it as part of finishing the work.
- **Merge workflow (owner's explicit, standing instruction):** once rule 4 is green locally
  (`python -m pytest tests/ -q` + `cd frontend && npm run build`), **commit and merge straight
  to `main`** every time — you do **not** need to ask each task, and do **not** open a PR unless
  asked. `main` auto-deploys to Render, so the local-green check is the safety gate: verify, then
  merge. Rules 2–3 still bind (quarantine-not-delete; behaviour-preserving, reversible steps).
  - *How to merge in a managed/web session:* the owner has confirmed direct `main` pushes are
    allowed for this repo even from Claude Code on the web. Do the work on the assigned
    `claude/...` branch, then `git checkout main`, fast-forward/merge the branch in, and
    `git push origin main` (re-sync the branch afterwards). **Only** if a push to `main` is
    actually rejected by the environment, fall back to pushing the feature branch and tell the
    owner. Never push to a branch you weren't told to.
- **Sources roadmap (owner 2026-10-15, multi-day, standing):** books/courses the owner sends are integrated by the 10-stage procedure in `docs/decisions/2026-10-15-sources-roadmap.md` (summary in `apps/learning-architecture/AGENTS.md` «برنامهٔ منبع‌ها»): full read → abstraction of the book's spirit into EXISTING tunnels → two-stage independent verification → tour batch 1 (scenario designer reads only the source, never the code) → tour batch 2 (whole system) → once a batch has zero defects (even S3), write/extend the ONE companion book («منطق و معماریِ فکر»: topic-ordered chapters, faithful source passages + worked examples from the scenarios + static/animated diagrams, sources in footnotes, no mention of tours; `apps/learning-architecture/book/`, «📖 کتاب» in the page, Word/PDF/MD/HTML; full Persian AND full English editions kept in lockstep) alongside the next work → per-scenario e-mail → archive the source in Drive → ask for the next source. Read it before any work on sources. **Resume after interruption (owner 2026-10-17):** a session may stop mid-tour (weekly limit); the tour's state lives in git, not in the scratchpad — `docs/tours/<source>-batch<n>/STATE.md` is the resume card (where we are + the exact next step), refreshed and pushed after every runner report / decision / merge (roadmap §5). A resuming session reads it first, checks it against `git log`, and continues from «گامِ بعدی»; a half-done round is re-run, never patched; `main` only moves on a green gate. **Zero-backtrack stop (owner 2026-12-18, binding — never forget):** keep working until the owner says stop; at EVERY moment the durable record in git (STATE resume card, `kit/checkpoint.sh`, reports, every branch pushed) must let a later session resume from exactly that point without one step back. Nothing that matters lives only in the scratchpad or only locally: after every runner/fixer hand-back, decision and merge ⇒ checkpoint + STATE + push at once, never «later». The past lapses (round-28–30 kits never checkpointed; merged work left only local; corpus not restored) must not repeat. **Depth rule for every tour of every source, both batches, from Pólya batch 2 on (owner 2026-10-17, binding — «no second chance»):** ≥ half the scenarios genuinely deep (olympiad/research proofs, open problems, high-stakes life decisions, multi-day returns); success = the person reaches a verified solution or the exact sticking point, not just correct coaching; math/formula scenarios in every tour with proper formula input/display; storyboards show forms as well as chat; an independent reviewer checks these four on the scenario design before any run (roadmap §7). **Above all (owner 2026-10-17): judge every scenario by TWO need maps** — what each system part it passes through is for and must deliver by itself at that moment (from the part's own design), and what the scenario's person needs at each moment; any unmet or poorly met need fails the scenario even if no written criterion names it; written criteria are the floor, not the ceiling (roadmap §9, `experiences/two-sided-needs-judging-for-scenario-tours.md`).
- **Open items are decided by you, not asked (owner 2026-10-15, standing):** «همیشه ببین دغدغه‌های من چی بوده و هست و به چه چیزایی تاکید دارم و بر اساس اون موارد باز رو انجام بده و هی نپرس». When an item is "waiting for the owner's decision", decide it yourself from his recorded concerns — no conventional numbers (only what follows from the axioms A0–A4 / existing theorems / cited data), honesty over inflated claims, no naive rejection and no blanket yes, everything connected (no islands), real benefit to his life — then do it, verify it independently, and report what you decided and why in one plain line. Ask only when an action is irreversible/outward-facing (deleting, publishing, money) or truly cannot be inferred.
- **Commits:** `type(scope): summary` — small, one concern, reversible; merge only when
  verified-green. Do not include model identifiers or session URLs in commit messages.
- **`/apps/learning-architecture` («معماری یادگیری عمیق و کارخانهٔ معرفت‌شناسی») — scoped page with its OWN
  handbook (owner 2026-10-11, standing).** Everything about it lives in `apps/learning-architecture/`:
  source (`src/`), build (`build.py`), and three living documents in `docs/` — `HANDBOOK.md` (philosophy,
  component map, how to use it, decisions, open items), `PROGRESS.md` (trend ledger → the progress chart),
  `WORKLOG.md` (signed, append-only). The owner reads the same files on GitHub and inside the page
  («📘 دفترچهٔ راهنما» button, `?doc=`). **Before touching this page — including any «نظارت و سرکشی» sheet
  on it — read `apps/learning-architecture/AGENTS.md` and follow it:** edit only the source, never the
  bundle in `frontend/public/assets/lla/`; run `python apps/learning-architecture/build.py`; add a WORKLOG
  entry (+ PROGRESS row if it moved forward/back, + handbook section). `tests/test_learning_architecture_handbook.py`
  fails the merge gate on any drift. Its «🗺 نقشه‌ها» shared graph (learning + epistemology + owner data) is DERIVED from the
  registries — never hand-edit it; add data to its registry (contract in that `AGENTS.md`, test `tests/test_graph.js`). Its floating «💬 دستیار» chat (`a26_assist.js`) also derives its awareness from the registries: a new view needs a `VIEW_META` entry and labelled form fields; assistant-filed «[دستیار · کمبودِ سامانه]» urgent sheets follow the «💬 دستیار» contract in that `AGENTS.md`. **Several routines work on this repo (urgent, general, backtest): who owns which paths is `docs/supervisor/ownership.json`; work in another routine's area only by that routine's own procedure and record it with `scripts/supervisor/handoff.py add` (a human session uses `--by session`) so the owner verifies it — `ship.sh` refuses unrecorded cross-area pushes.** **Scope:** nothing from the rest of Lifemanager goes into that
  handbook or page (the rest is still in flux); the owner will wire connections himself later.

## What this system is

```
React SPA (Vite, RTL) ──/api──▶ FastAPI app ──▶ async SQLAlchemy ──▶ Postgres (SQLite in tests)
   │  (JWT in localStorage, axios lib/api.js)        │
   │                                                  ├─ AI layer: providers → models → task routes
   │                                                  │   (catalog/manager/inference/tester)
   │                                                  ├─ Celery (redis) for async jobs
   │                                                  └─ Google Drive / Sheets / Maps integrations
```

Per-user data is scoped by `user_id` (legacy rows have `user_id IS NULL`; auth dependencies
`get_optional_user_id` / `get_required_user_id` fall back to an anon scope when configured).
Backend degrades gracefully without optional credentials (Drive/Maps/LLM keys → local
fallbacks / placeholder responses).

## How to run

```bash
# Backend (Python 3.11)
pip install -r requirements.txt
uvicorn main:app --reload            # dev server (serves API; SPA served from frontend/dist)

# Frontend (Node 18+/22)
cd frontend && npm install
npm run dev                          # Vite dev @ 5173, proxies /api → http://localhost:8000
npm run build                        # production build → frontend/dist (tsc-free; vite build)

# Tests (the merge gate)
python -m pytest tests/ -q
cd frontend && npm run build         # must compile clean
# (frontend unit tests: cd frontend && npm test  — vitest)
```

Render free tier runs `Base.metadata.create_all()` + idempotent startup `ALTER TABLE … ADD
COLUMN IF NOT EXISTS` (see `app/main.py` startup_event); alembic migrations live in
`migrations/` for the production path. **New model ⇒ register it in `app/models/__init__.py`**
so `create_all()` sees it; **new column on an existing table ⇒ add an idempotent startup ALTER
in `main.py` AND an alembic migration.**

## Where things live

| Area | Location |
|------|----------|
| FastAPI app + router wiring + startup migrations | `app/main.py` |
| HTTP routers (one file per domain, absolute `/api/...` paths) | `app/routes/*.py` |
| SQLAlchemy models (one file per entity; registered in `__init__`) | `app/models/*.py`, `app/models/__init__.py` |
| Pydantic request/response schemas | `app/schemas/*.py` |
| Business logic (no FastAPI imports) | `app/services/*.py`, `app/services/ai/*`, `app/services/context_engine/*` |
| AI provider/model/routing + inference | `app/services/ai/` (`model_service`, `nlp_service`, `provider_service`), `app/routes/ai.py`, `app/models/ai_provider.py`, `ai_model_config.py` |
| Auth (JWT, Google OAuth, data-scope) | `app/dependencies/auth.py`, `app/services/auth_service.py`, `app/routes/auth.py`, `auth_google.py` (conditionally mounted) |
| Frontend pages | `frontend/src/pages/*.jsx` (lazy-free; routed in `App.jsx`) |
| Frontend routing / nav / API client | `frontend/src/App.jsx`, `components/Sidebar.jsx`, `components/Layout.jsx`, `lib/api.js` |
| Docs map / inventories | `docs/` (`ARCHITECTURE_INVENTORY.md`, `API.md`), `docs/overhaul/` (audit log + ledgers) |
| Binding lessons | `experiences/` (format in its README — merge, don't replace) |
| Decision reports | `docs/decisions/` (root `decision_*.md` is gitignored) |
| `/apps/learning-architecture` page (source, build, its own handbook/progress/worklog) | `apps/learning-architecture/` (start at its `AGENTS.md`); host: `frontend/src/pages/LearningArchitecturePage.jsx`, `frontend/src/components/learning-architecture/`; data: `app/routes/app_records.py` |

## Conventions

- **API responses:** most endpoints return data directly or `{ok: bool, ...}`; some legacy use
  `success`. When touching one, return BOTH keys rather than renaming.
- **Routers** carry absolute `/api/...` paths in their decorators and mount with **no prefix**
  (a few are dual-mounted at `/x` and `/api/x` — mirror the nearest neighbour). Register new
  routers in `app/main.py`'s "Include routers" block; `/api/*` is already whitelisted in the
  SPA catch-all `_API_PREFIXES`.
- **UI text is Persian (RTL).** Every page sets `dir="rtl"` on its root container (no global
  flip — pages are individually RTL-aware). Styling is Tailwind only, no external CSS files.
- **Bidi rule:** any Persian string that mixes Latin/numbers/punctuation (`تنظیمات AI`,
  `Import + …`) MUST sit inside an explicit `dir="rtl"` ancestor, or the browser scrambles the
  phrase order. A green build does NOT catch this — verify mixed strings visually or wrap the
  nearest block in `dir="rtl"`.
- **Secrets:** API keys are encrypted at rest (`app/services/crypt_service.py`) and never
  returned to the client — responses expose `has_api_key` / a masked hint only. Read keys from
  the DB first, then env-var fallback.
- **Migrations:** new table → model + `models/__init__.py`. New column on an existing table →
  idempotent startup `ALTER … ADD COLUMN IF NOT EXISTS` in `main.py` **and** an alembic
  migration. Never assume `create_all()` alters existing tables — it doesn't.
- **Live system map (owner's standing directive — «هیچ تغییری نباید از نقشه جا بماند»):**
  the `/system-map` page's «دیاگرام زنده» tab is generated by INTROSPECTION
  (`app/services/system_graph_service.py`), so every change MUST show up there instantly and
  automatically. That holds as long as you follow the existing conventions — the map derives
  itself from them: new routers appear because they're mounted in `app/main.py`; new
  models/tables because they're registered in `app/models/__init__.py`; new services because
  they're files under `app/services/`; background loops because their asyncio task is parked
  on `app.state.<name>_task`; scheduler jobs because they're tuples in `jobs_engine.JOBS`;
  new frontend pages because they're entries in `frontend/src/lib/routesMeta.js` (which is
  ALSO what App.jsx routes from — one registry, one truth; its per-line format is parsed by
  the backend, keep it). **Never hand-edit the map to reflect a change** — if something you
  added doesn't appear on the diagram, you bypassed a convention above; fix the registration,
  not the map. The pulse (light on the wires) is real traffic only — never fake activity.
