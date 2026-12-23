[← Back to Root Repository](../README.md)

# Backend Service · Who is That Pykemon

FastAPI video generation backend powered by `rembg` (u2net ONNX session), Pillow, MoviePy, and NumPy. Isolates subjects from uploaded images, synthesizes jet-black silhouettes, and renders customized video reveal clips with audio.

## Table of Contents

- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
- [Environment Configuration](#environment-configuration)
- [Assets](#assets)
- [Testing](#testing)

## Architecture

The backend consists of four primary subsystems:

- **REST & Queue Interface (`app/main.py`)**: Exposes health checks, theme listings, and asynchronous job endpoints.
- **Image Processing (`app/services/image_processor.py`)**: Removes backgrounds via `rembg`, applies Hermite alpha solidifications, and generates pure `#000000` silhouettes.
- **Video Composition (`app/services/video_generator.py`)**: Assembles 1920x1080 24fps MP4 clips using MoviePy, composite clips, and custom text badges.
- **Lifecycle & Garbage Collection (`app/utils/cleanup.py`)**: Runs an automated periodic worker purging temporary MP4 artifacts older than 15 minutes.

```text
backend/
├── app/
│   ├── config.py             # Global constants, paths, and theme presets
│   ├── main.py               # FastAPI application, route handlers, and CORS
│   ├── services/
│   │   ├── image_processor.py # Background isolation and silhouette generation
│   │   ├── job_manager.py     # Asynchronous task queue and status tracker
│   │   └── video_generator.py # MoviePy composition and text overlay rendering
│   └── utils/
│       ├── assets_init.py     # Procedural asset synthesis fallback
│       ├── cleanup.py         # Periodic disk garbage collector
│       └── validator.py       # Image MIME type and file size validation
├── assets/                   # Theme backgrounds, audio clips, and TrueType fonts
├── tests/                    # Pytest test suite
├── Dockerfile                # Multi-stage container definition
└── requirements.txt          # Python runtime dependencies
```

## Prerequisites

- Python 3.11 or later
- FFmpeg installed and available on system `$PATH`
- System graphics libraries (`libgl1`, `libglib2.0-0` on Debian/Ubuntu)

## Quick Start

Run from the repository root:

```bash
make install-backend    # Creates .venv and installs dependencies
make dev-backend        # http://localhost:8000 with hot reload
```

Interactive API documentation is at `http://localhost:8000/docs`. The first render downloads the u2net model to `~/.u2net/`; after that the service works offline.

## API Reference

### Health Check

```http
GET /health
```

Returns service status and version information.

### List Themes

```http
GET /api/themes
```

Returns array of supported themes (`classic`, `gold`, `neon`).

### Submit Video Job (Async)

```bash
curl -F file=@portrait.jpg -F name=Ada -F theme=classic \
  http://localhost:8000/api/jobs
```

| Field | Required | Default | Rules |
| :--- | :--- | :--- | :--- |
| `file` | Yes | | JPEG, PNG or WEBP. At most 15 MB, 4096x4096 pixels, and 16 megapixels. |
| `name` | No | `Someone` | At most 100 characters. Non-printable characters are removed. |
| `theme` | No | `classic` | `classic`, `gold` or `neon`. Unknown values become `classic`. |
| `font_style` | No | `solid` | Accepted and stored, but the rendered video currently always uses the solid font. |

Returns HTTP 202:

```json
{
  "job_id": "4a7f8e81c0d94c0e9d0f6f0b8f3f2a11",
  "status": "QUEUED",
  "message": "Job queued..."
}
```

### Poll Job Status

```http
GET /api/jobs/{job_id}
```

```json
{
  "job_id": "4a7f8e81c0d94c0e9d0f6f0b8f3f2a11",
  "status": "COMPLETED",
  "progress": 100,
  "message": "Video generated successfully!",
  "download_url": "/api/jobs/4a7f8e81c0d94c0e9d0f6f0b8f3f2a11/download",
  "error": null
}
```

| Status | Progress |
| :--- | :--- |
| `QUEUED` | 5 |
| `REMOVING_BACKGROUND` | 30 |
| `GENERATING_SILHOUETTE` | 60 |
| `RENDERING_VIDEO` | 85 |
| `COMPLETED` | 100, with `download_url` set |
| `FAILED` | 0, with `error` set |

Jobs live in memory, so a restart loses them. Finished jobs are eligible for cleanup after 15 minutes.

### Download Rendered Video

```http
GET /api/jobs/{job_id}/download
```

Returns the MP4. The `Content-Disposition` header carries an ASCII filename and a UTF-8 one (RFC 5987), so names with Turkish or other non-ASCII characters download correctly.

### Legacy Synchronous Render

```http
POST /generate-video
```

Takes the same fields as `/api/jobs` and returns the MP4 in the same request. It bypasses the job queue and its limits, so prefer `/api/jobs`.

### Errors

Errors return JSON with a `detail` message.

| Code | Cause |
| :--- | :--- |
| 400 | Empty, unsupported, oversized in pixels, or corrupted image; name too long; video not ready or expired |
| 404 | Unknown or expired job |
| 413 | File larger than 15 MB |
| 422 | `file` is missing |
| 500 | Rendering failed in `/generate-video` |
| 503 | The queue already holds `MAX_QUEUED_JOBS` unfinished jobs |

## Environment Configuration

Variables are read from the process environment. `.env` files are not loaded.

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `ALLOWED_ORIGINS` | string | `*` | Comma-separated CORS origins. Credentials are allowed only when this is not `*`. |
| `MAX_CONCURRENT_JOBS` | integer | `3` | Jobs processed at the same time. |
| `MAX_QUEUED_JOBS` | integer | `20` | Unfinished jobs accepted before returning 503. |
| `TEMP_DIR` | string | `/tmp/who_is_that_pykemon` | Directory for rendered videos. Files older than 15 minutes are deleted every 5 minutes. |

## Assets

At startup, `ensure_assets()` creates a background image if `assets/background.png` is missing, and a chiptune track if neither `assets/whos_that_pokemon.mp3` nor `.wav` exists.

## Testing

Run from the repository root:

```bash
make test-backend                                   # Full suite with coverage
.venv/bin/pytest backend/tests/test_api.py -v       # One file
```

Tests render real video, so they need FFmpeg and the u2net model.
