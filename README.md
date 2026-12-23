<p align="center">
  <a href="https://atacanymc.github.io/who-is-that-pykemon/"><img src="docs/media/reveal.webp" alt="Sample clip: the black silhouette of a cartoon python, then the full-color python under the words It's Pykemon" width="820" /></a>
</p>

<h1 align="center">Who is That Pykemon?</h1>

<p align="center">
  Upload a portrait, type a name, and get the silhouette-and-reveal clip from the 90s TV break as a 1080p video.
</p>

<p align="center">
  <a href="https://github.com/AtaCanYmc/who-is-that-pykemon/actions/workflows/ci.yml"><img src="https://github.com/AtaCanYmc/who-is-that-pykemon/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/AtaCanYmc/who-is-that-pykemon/releases"><img src="https://img.shields.io/github/v/release/AtaCanYmc/who-is-that-pykemon" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/AtaCanYmc/who-is-that-pykemon" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://atacanymc.github.io/who-is-that-pykemon/">Try the preview</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#api">API</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

The clip above was rendered by this project's video compositor from [a drawing of our mascot](docs/images/mascot.svg).

- **Self-hosted.** Photos go to the server you run and nowhere else. Finished videos are deleted within about 20 minutes.
- **Works offline.** Once the background-removal model is downloaded, rendering needs no network and no GPU.
- **Web app and API.** An installable web app in English, Turkish and French, on top of a small REST API.
- **Three themes.** Kanto Classic, Johto Gold and Cyber Neon change the colors of the reveal text.

## Quick start

You need Docker with Compose.

```bash
git clone https://github.com/AtaCanYmc/who-is-that-pykemon.git
cd who-is-that-pykemon
docker compose up --build -d
```

The first build takes a while because it downloads the u2net model into the backend image. Then open:

| Address | What it is |
| :--- | :--- |
| `http://localhost:3000` | Web app |
| `http://localhost:8000/docs` | Interactive API documentation |
| `http://localhost:8000/health` | Health check |

Stop everything with `docker compose down`.

## How it works

![Architecture: the web app posts a photo to the FastAPI job queue, which removes the background with rembg, builds a silhouette, renders with MoviePy and serves the MP4](docs/images/architecture.svg)

1. **Validate.** The backend accepts JPEG, PNG and WEBP up to 15 MB, 4096 pixels per side, and 16 megapixels.
2. **Cut out the subject.** `rembg` runs the u2net model on the CPU, then the edges are firmed up so the subject has no translucent halo.
3. **Make the silhouette.** The same outline is filled with solid black.
4. **Render.** MoviePy and FFmpeg produce a 1920x1080, 24 fps H.264 MP4 with AAC audio.

| Time | On screen |
| :--- | :--- |
| 0 to 3.3 s | Black silhouette |
| 3.3 to 6.77 s | Full-color subject with "IT'S [NAME]!" |

Rendering takes longer than a web request should, so the API queues each job and the client polls for progress.

## API

Submit a photo. The response has a `job_id`:

```bash
curl -F file=@portrait.jpg -F name=Ada -F theme=classic \
  http://localhost:8000/api/jobs
```

Poll until `status` is `COMPLETED`, then download the video:

```bash
curl http://localhost:8000/api/jobs/JOB_ID
curl -o reveal.mp4 http://localhost:8000/api/jobs/JOB_ID/download
```

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/jobs` | Queue a video |
| `GET` | `/api/jobs/{job_id}` | Check progress |
| `GET` | `/api/jobs/{job_id}/download` | Download the MP4 |
| `GET` | `/api/themes` | List themes |
| `GET` | `/health` | Check status and version |
| `POST` | `/generate-video` | Render in a single request (legacy) |

Fields, statuses and error codes are in the [backend documentation](backend/README.md#api-reference).

## Configuration

The backend reads these from its process environment. It does not load `.env` files.

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `ALLOWED_ORIGINS` | `*` | Comma-separated origins allowed by CORS. Set this before exposing the API. |
| `MAX_CONCURRENT_JOBS` | `3` | Videos rendered at the same time |
| `MAX_QUEUED_JOBS` | `20` | Unfinished jobs allowed before the API returns 503 |
| `TEMP_DIR` | `/tmp/who_is_that_pykemon` | Where finished videos are kept until cleanup |

The frontend has one build-time variable, `VITE_API_URL`, the address of the backend. When it is empty, the web app calls its own origin.

Docker Compose sets `TEMP_DIR` and `VITE_API_URL` in [docker-compose.yml](docker-compose.yml). Edit that file to change them or to add the others.

The API has no authentication or rate limiting. Put it behind a proxy that provides both before making it public.

## Deploy

CI publishes both images from `main`:

```bash
docker pull ghcr.io/atacanymc/who-is-that-pykemon-backend:latest
docker pull ghcr.io/atacanymc/who-is-that-pykemon-frontend:latest
```

The published frontend image calls its own origin, and its Nginx config forwards `/api/` to a host named `backend` on port 8000.

You can also host the web app on Vercel, with `VITE_API_URL` pointing at a backend you run elsewhere:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AtaCanYmc/who-is-that-pykemon&env=VITE_API_URL&envDescription=Backend%20API%20URL%20for%20video%20generation)

## Develop without Docker

You need Python 3.11 or later, Node.js 20 or later, and FFmpeg on your `PATH`. Debian and Ubuntu also need `libgl1` and `libglib2.0-0`.

```bash
npm ci
make setup
cp frontend/.env.example frontend/.env
```

Start each server in its own terminal:

```bash
make dev-backend     # http://localhost:8000
make dev-frontend    # http://localhost:5173
```

The first video you render downloads the u2net model to `~/.u2net/`.

| Command | What it does |
| :--- | :--- |
| `make test` | Backend tests and frontend type check |
| `make lint` | Ruff and documentation checks |
| `make format` | Fix and format the backend |
| `make dev-docs` | Serve the project site on port 4000 |
| `make help` | List every command |

## Desktop app

<p align="center">
  <img src="docs/images/desktop-preview.png" alt="The desktop app window with a photo drop area, name field, theme choices and a Generate Video button" width="820" />
</p>

The desktop app is the same interface in a native window, built with Tauri 2. It does not include the video renderer, so it needs a running backend.

The installers on the [releases page](https://github.com/AtaCanYmc/who-is-that-pykemon/releases) expect a backend at `http://localhost:8000`, so start one on the same computer first, for example with `docker compose up --build -d backend`. Installers up to v1.5.1 were built without a backend address and cannot render videos.

To use a different address, build the app yourself. Install [Rust](https://rustup.rs) and the [Tauri system dependencies](https://v2.tauri.app/start/prerequisites/), finish the setup above, and set the address when you build. Without it, the app has no backend to call:

```bash
VITE_API_URL=http://localhost:8000 make desktop-build
```

If macOS says a downloaded app is damaged, that is its quarantine flag on an unsigned app. If you trust the download, clear the flag:

```bash
xattr -cr "/Applications/Who is That Pykemon.app"
```

## Repository layout

| Path | Contents |
| :--- | :--- |
| [backend/](backend/README.md) | FastAPI service, job queue, rendering pipeline, tests |
| [frontend/](frontend/README.md) | React 19 and TypeScript web app |
| [src-tauri/](src-tauri/tauri.conf.json) | Desktop wrapper |
| [docs/](docs/index.html) | Project site, served by GitHub Pages |
| [scripts/](scripts/verify-grounding.py) | Documentation linters |

## Project

- [Contributing guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md) for private vulnerability reports
- [Roadmap](ROADMAP.md) and [changelog](CHANGELOG.md)

The code is released under the [MIT License](LICENSE).

This is an unofficial fan parody. Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and Game Freak, who are not affiliated with this project.
