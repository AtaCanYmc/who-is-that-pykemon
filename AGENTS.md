# AGENTS.md

"Who is That Pykemon": a FastAPI video-synthesis backend + React 19 TypeScript PWA frontend + Tauri 2 desktop wrapper. It renders 1920x1080 24fps 6.77s reveal MP4s ("Who's that Pokemon" style) from a portrait image using `rembg` (u2net ONNX) background removal and MoviePy/FFmpeg.

## Layout

- `backend/` FastAPI app, package `app`, entrypoint `app.main:app`, run from `backend/`. `app/services/`: `image_processor.py`, `video_generator.py`, `job_manager.py`. `app/utils/`: `assets_init.py`, `cleanup.py`, `validator.py`. `app/config.py` holds constants. `backend/assets/` fonts/audio/background. `backend/requirements.txt` includes pytest plugins. Scoped docs in `backend/README.md`.
- `frontend/` React + Vite + TS strict (`noUnusedLocals`, `noUnusedParameters`), Tailwind 4, `vite-plugin-pwa`. Main `src/App.tsx`, components in `src/components/`, i18n in `src/i18n/translations.ts`, `npm` package name `who-is-that-pykemon`. Scoped docs in `frontend/README.md`.
- `src-tauri/` thin Tauri 2 shell; `frontendDist` `../frontend/dist`, devUrl `http://localhost:5173`, `beforeDevCommand`/`beforeBuildCommand` build the frontend. Separate Cargo project; `make desktop-*` / `npm run desktop:*`.
- `docs/` static GitHub Pages site served raw, no build step. `docs/media/` holds the sample clip rendered by `video_generator` from `docs/images/mascot.svg`.
- `scripts/` `verify-grounding.py` + `verify-anti-slop.py`, custom markdown linters run on all `*.md`.
- `Makefile` dev/CI shortcuts; `.venv` at repo root is the Python venv used by the Makefile (`VENV ?= .venv`, `.venv/bin/...`). Root `package.json` only wires husky/commitlint/lint-staged + Tauri CLI + `*:frontend` passthroughs; install root `npm ci` too (husky `prepare`).
- `CONTRIBUTING.md`, `SECURITY.md`, `ROADMAP.md`, `CHANGELOG.md`, `.editorconfig`, `.pre-commit-config.yaml`, `.markdownlint.json` at root.

## Setup prerequisites

- Python 3.11+ (ruff target `py311`; CI uses 3.11/3.12; repo venv may be newer). Node.js 20+ (CI uses 22). FFmpeg on `PATH`. On Linux, `libgl1` + `libglib2.0-0`. Rust/Cargo only for `src-tauri`.
- `make setup` (creates root `.venv`, installs `backend/requirements.txt`, `npm ci --prefix frontend`), or manually `.venv/bin/pip install -r backend/requirements.txt`.
- On first run, `rembg` downloads `u2net.onnx` to `~/.u2net/` (one-time network); afterwards runs offline. Backend tests hit real rendering and need FFmpeg + model; they are not mocked.
- Backend reads env vars from process env only; no `.env` auto-loading (no python-dotenv). Vars: `TEMP_DIR` (default `/tmp/who_is_that_pykemon`, created at import), `MAX_CONCURRENT_JOBS` (3), `MAX_QUEUED_JOBS` (20, HTTP 503 when full), `ALLOWED_ORIGINS` (default `*`). `.env` files are gitignored; `.env.example` is a template.
- Frontend `VITE_API_URL`; Vite loads `frontend/.env*`, fallback `''` (same origin). Local dev with Vite on 5173 + backend on 8000 needs `frontend/.env` with `VITE_API_URL=http://localhost:8000`; no Vite proxy is configured. See `frontend/.env.example`. Backend `CORS` default `*`.
- `backend/app/utils/assets_init.py` `ensure_assets()` at startup regenerates missing `background.png`, and generates chiptune `whos_that_pokemon.wav` if neither `.mp3` nor `.wav` audio exists; `video_generator` prefers `backend/assets/whos_that_pokemon.mp3`, falls back to `.wav`, then renders silent. Fonts `pokemon_solid.ttf`/`pokemon_hollow.ttf` must exist in `backend/assets/fonts/`.

## Commands (all verified)

Use the root `.venv`; backend pytest runs from repo root.

- Backend tests: `make test-backend` = `.venv/bin/pytest backend/tests/ -v --cov=backend/app --cov-report=term-missing`. Plain `.venv/bin/pytest backend/tests/ -q`. Single test `.venv/bin/pytest backend/tests/test_api.py::test_health_endpoint -v`. `pytest-asyncio`; async tests need `@pytest.mark.asyncio`. Fixtures in `backend/tests/conftest.py`. Each test file inserts `backend/` on `sys.path` itself.
- Frontend "test" is typecheck only, NOT unit tests: `make test-frontend` = `npm test --prefix frontend` = `tsc --noEmit`. Build `npm run build --prefix frontend` = `tsc && vite build`. Dev `npm run dev --prefix frontend` (port 5173, host true). `npm test` at root forwards to frontend.
- Lint: `make lint` = `ruff check backend` + `make lint-docs`. `.venv/bin/ruff check backend`; `.venv/bin/ruff format --check backend`; `make format` = `ruff check --fix` + `ruff format`. Ruff config in root `pyproject.toml`: line-length 100, `target-version = "py311"`, rules E/W/F/I/UP/B/RUF, `known-first-party = ["app"]`, `E501` ignored, `B008` ignored (FastAPI `Depends`/`File`/`Form`), ambiguous-unicode rules ignored for Turkish. CI does NOT run ruff; husky pre-commit (lint-staged) does on staged files.
- Docs lint: `make lint-docs` = `python3 scripts/verify-grounding.py` + `python3 scripts/verify-anti-slop.py`. `make test` + `make lint` for full local verification. Order in CI: lint/docs -> backend tests -> frontend typecheck+build -> docker compose build.
- Desktop: `make desktop-dev` / `make desktop-build`, needs Rust; config `src-tauri/tauri.conf.json`.
- Docker: `docker compose up --build -d` (backend :8000, frontend nginx :3000); `make docker-up`. Compose hardcodes `TEMP_DIR`, `VITE_API_URL=http://localhost:8000`; it does not read `.env` values for those keys.

## Conventions and gotchas

- Markdown rules enforced repo-wide on every `*.md` (including this file), via `scripts/verify-anti-slop.py`, CI, and pre-commit: NO em-dash; no marketing buzzwords from `FORBIDDEN_BUZZWORDS` in `scripts/verify-anti-slop.py` (case-insensitive; do not quote those words either); relative links must resolve (code fences/inline spans stripped before checking); style per `.markdownlint.json`. `trailing-whitespace` + `end-of-file-fixer` pre-commit hooks on all files; LF endings.
- Conventional Commits enforced by commitlint (husky `commit-msg`, `@commitlint/config-conventional`, header max length 120). Husky `pre-commit` runs `npx lint-staged`: staged `backend/**/*.py` -> `./.venv/bin/ruff check --fix` + `ruff format`; staged `frontend/src/**/*.{ts,tsx}` -> `npm test --prefix frontend`. Keep root `node_modules` installed. `docs` commit type used for markdown.
- Releases are automated by release-please from conventional commits on `main`. Do NOT hand-edit `CHANGELOG.md` or version fields; release-please syncs `package.json`, `frontend/package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, `docs/index.html`, and `backend/app/__init__.py` `__version__`. `/health` reports `__version__`; keep the `x-release-please-version` comment on that line, because release-please skips the file without it.
- i18n: `Language = 'tr' | 'en' | 'fr'`; `translations: Record<Language, Translations>`. Any new UI string key must be added to ALL THREE locales or `tsc` fails. Ruff ignores RUF001-003 for Turkish characters; `main.py` has explicit Turkish->ASCII mapping + Unicode `Content-Disposition` (RFC 5987) sanitization for downloads.
- Backend async job queue: `POST /api/jobs` (multipart `file`, `name`, `theme`, `font_style`, `202` + `job_id`) -> `GET /api/jobs/{id}` (`QUEUED`/`REMOVING_BACKGROUND`/`GENERATING_SILHOUETTE`/`RENDERING_VIDEO`/`COMPLETED`/`FAILED`, `download_url` when completed) -> `GET /api/jobs/{id}/download`. Legacy sync `POST /generate-video`. `GET /health`, `GET /api/themes`. `job_manager` runs CPU-bound rembg/MoviePy in `loop.run_in_executor`, gated by asyncio semaphore; jobs pruned after 15 min; a daemon thread GCs `TEMP_DIR` files older than 15 min every 5 min; rendered MP4s written `pykemon_*.mp4` in `TEMP_DIR`.
- Validation: JPEG/PNG/WEBP only, max 15 MB, max 4096x4096, 16 MP, `name` max 100 printable chars, invalid `theme` falls back to `classic`, `font_style` `hollow` uses hollow font else solid (only `solid`/`hollow` have real fonts despite `arcade`/`sans` in docstrings).
- Themes `classic`/`gold`/`neon` in `app/config.py`. Video `SILHOUETTE_DURATION=3.3`, `TOTAL_DURATION=6.77`.
- `frontend` has no ESLint; type safety is `tsc --noEmit`. PWA service worker autoUpdate. `docs/` page and `README` badges are not part of tests. Python code style 4-space indent; TS/TSX 2-space per `.editorconfig`.
- CI also checks required governance files exist, `docker compose config`, and `docker compose build`. `make clean` removes caches/`frontend/dist`/`src-tauri/target`.
