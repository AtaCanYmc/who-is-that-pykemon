# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.5.3](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.5.2...v1.5.3) (2026-12-24)


### Bug Fixes

* **backend:** report the released version in /health ([cf8575f](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/cf8575f3def35203492cc96a542304115110d3e8))
* **backend:** report the released version in /health ([3592813](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/3592813d2a1e66cf8d44dad3d7c7a58e4f224328))
* **ci:** publish versioned Docker images for automated releases ([#50](https://github.com/AtaCanYmc/who-is-that-pykemon/issues/50)) ([571c39d](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/571c39da6c67b4e248925dd35dc1ad8a9a274cbd))

## [1.5.2](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.5.1...v1.5.2) (2026-12-23)


### Bug Fixes

* apply hollow font and set desktop backend address ([f587466](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/f5874660985ae37841e8f34f938b2a67877a655b))
* **backend:** apply font style to rendered reveal videos ([b415cac](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/b415cacecee84c3f647e0331bcef480f3436f3a5))
* **backend:** draw base letter when the reveal font lacks a glyph ([b5183fe](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/b5183fed06cab55dab40660b6d87950243f66a05))
* **backend:** draw base letter when the reveal font lacks a glyph ([4d80df8](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/4d80df8b0f3f5651755ca83359bcbd2275275662))
* **desktop:** build installers with a local backend address ([46f74db](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/46f74db46df53931d19d970af6d74d78625dd80a))


### Documentation

* add AGENTS.md for project overview and setup instructions ([59ad53b](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/59ad53b2a0bb92e3ff17d264e19ef0ad02cbbd57))
* add sample reveal clip to project site ([5b0be24](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/5b0be246a09ab1f9bb2272404d55666d48e33eae))
* rebuild project site and documentation ([a79a0d8](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/a79a0d8efe592de2e40235d353a27b04a0abb827))
* rebuild project site and documentation ([75999a1](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/75999a1c7f5b1bf0ed11ba5d9d8d9b957fca3ade))
* replace mermaid architecture diagram with editorial SVG ([51bf2e2](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/51bf2e248e2fa88e62f86beb8624990bf7f25815))

## [1.5.1](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.5.0...v1.5.1) (2026-11-18)


### Documentation

* add macos gatekeeper quarantine resolution tip ([e32d7fc](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/e32d7fc8a8d27ab823c7197a908ce47a630f8afd))
* showcase desktop studio preview screenshot in readme and web documentation ([4d5ab7f](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/4d5ab7f306501d08c97ecf54cc3d67ece5183f99))

## [1.5.0](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.4.0...v1.5.0) (2026-11-18)


### Features

* **desktop:** add tauri 2 desktop application scaffolding and build targets ([da2691b](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/da2691b18baf227bf86acfcb8f760d1a2dea4d4f))
* **downloads:** add direct compiled desktop app downloads with os detection and release workflow ([879b6a7](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/879b6a70e8a420b9c970023b871ca66292e7ef08))
* **pages:** add promotional showcase website and github pages deployment workflow ([b4b33a0](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/b4b33a0d046fea0451353131b9648645e0271edf))
* **release:** configure release-please to synchronize version across all application subsystems ([8d38f93](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/8d38f93b04f56db2957f8d484ede4b96aae2b7bd))


### Bug Fixes

* **security:** harden input validation, concurrency bounds, headers, and container permissions ([3a1d557](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/3a1d55734a471bc95f6be135253aa2bf750f9b76))


### Documentation

* add governance workflows, anti-slop linters, and pre-commit hooks ([5789e58](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/5789e58cd11443aad8266204ff88388d27ed98b5))
* add turkish legal and kvkk compliance audit report ([0c754a4](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/0c754a48698f06216366906acef88ef7c9c3ba9b))
* upgrade repository governance and documentation to production standards ([03e48d2](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/03e48d2afde3d4689154db91b8d7e263a2a6877c))

## [1.4.0](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.3.0...v1.4.0) (2026-08-28)


### Features

* add font style options and update related components for badge rendering ([f9bde47](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/f9bde47efdd200768c85810e17ca0d02155fee47))
* update input field to convert text to uppercase based on language ([31fa375](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/31fa375d38c2f0a0ab7a2b97b7d6e2c1754b3622))

## [1.3.0](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.2.0...v1.3.0) (2026-08-26)


### Features

* add support for Turkish characters in Content-Disposition headers and implement related tests ([2f83912](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/2f83912dc762bc7cf68e7c9ed1564a0ad6d6a9bd))

## [1.2.0](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.1.0...v1.2.0) (2026-08-26)


### Features

* improve API URL handling and add backend connection error translations ([9d6a521](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/9d6a5211019968fdf6facc53d1084845ac5d8e96))


### Bug Fixes

* ensure husky script runs without failure during preparation ([bc84ece](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/bc84ece2a0f8464fdd36525a782776fbbccd0596))

## [1.1.0](https://github.com/AtaCanYmc/who-is-that-pykemon/compare/v1.0.0...v1.1.0) (2026-08-26)


### Features

* add end-to-end processing workflow diagram to README ([7b9638d](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/7b9638dd6bd9b5e8a1ae92f609a0b6a0e48c3f2d))
* add GitHub Actions workflow for building and publishing Docker containers to GHCR ([ae4b24f](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/ae4b24f463d4e36ad2a21a07e04c90b6264d9672))
* add language selector component and implement translations for UI elements ([852af9e](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/852af9e001ce35de9abf2a22f9fa67d478fc280b))
* add pre-commit and commitlint configuration for code quality enforcement ([42e72ea](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/42e72ea94142bfcd73262bb9b319a37500cdce92))
* add release management configuration and update Node.js version in CI ([1842434](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/18424348c139c7221aefb616a74b3ae5683c2894))
* add Vercel deployment instructions and configuration for frontend PWA ([d97303e](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/d97303eed24dcf731bfd87547f0c287e0dda6faf))
* add web app manifest and enhance image processing for improved background removal ([2281e3f](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/2281e3f2abfedbe157a41bdd5606a9374e20a906))
* enhance app layout and functionality with responsive design, keyboard shortcuts, and improved action bar ([29ace94](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/29ace945b5f464e3cff72e0e7d425dc60ebdac50))
* enhance app with live badge preview, sound effects, and bottom action bar ([8c22238](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/8c222385d96e353c31c4a98ed3d1dc6ccf0daebf))
* enhance image processing features with cropping tool and theme selection ([2640e91](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/2640e91226e385ca055d7761f07aed69d47f5eb6))
* implement asynchronous job manager and background cleanup for video generation ([dc8fbf6](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/dc8fbf6c37195a45664d8d303fd7c4c9e0432a59))


### Bug Fixes

* adjust silhouette and total duration settings for improved video output timing ([91453fe](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/91453fe5d210e8b882c5b23779239fc3ecb0c9dc))
* adjust video generation settings for 16:9 aspect ratio and improve text positioning in video output ([7acaca7](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/7acaca7b617e2252c6ae551e5c317fb61be97541))
* update docker-compose to use local backend assets directory for improved development workflow ([461780c](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/461780ca04a6ab295fe5c95a1ad332c2808670a2))
* update nginx configuration to include site.webmanifest in caching rules ([45bc87d](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/45bc87ddf67d8c6598894d43179d5884e226e26d))


### Documentation

* update README with enhanced project description, badges, and deployment instructions ([e8660ae](https://github.com/AtaCanYmc/who-is-that-pykemon/commit/e8660aede76565421f96d7d1ba656b79e14d8b06))

## [1.0.0] - 2026-08-26

### Added
- **FastAPI Backend Pipeline**:
  - AI-powered background removal using `rembg` (`u2net` ONNX session).
  - Silhouette generation with pure `#000000` fill and alpha channel preservation.
  - MoviePy 9:16 vertical MP4 video synthesis with Pokémon-style typography and audio synchronization.
  - Procedural ray-burst background generator and 8-bit chiptune audio synthesizer for standalone fallback.
  - Background task for temporary video file cleanup after client download.
- **Frontend PWA (Progressive Web App)**:
  - React 18, Vite, TypeScript, and Tailwind CSS.
  - Responsive mobile-first UI with photo upload, camera trigger, and drag-and-drop.
  - Native Web Share API integration and direct `.mp4` file download.
  - PWA support with `manifest.webmanifest`, Pokéball SVG icons, and `vite-plugin-pwa` service worker.
- **Testing & Quality Assurance**:
  - Comprehensive Pytest test suite covering image processing, video generation, and REST API endpoints.
  - TypeScript strict type checking.
- **DevOps & Containerization**:
  - Multi-stage Dockerfile for frontend (Node.js build + Nginx Alpine) and backend (Python 3.11 slim + FFmpeg + pre-cached AI model).
  - Docker Compose orchestration with health checks and volume persistence.
  - Automated GitHub Actions CI pipeline.
- **Documentation**:
  - English documentation, README hero banner, LICENSE (MIT), Contributing guide, Code of Conduct, and Security policy.
