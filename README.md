# SentimentIQ — Frontend

A React frontend for the SentimentIQ Spring Boot API. Supports single text analysis, multi-sentence batch analysis, and plain text file upload.

---

## Stack

| Layer | Technology |
|---|---|
| UI Library | React 18 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v6 |
| Fonts | Syne + Space Mono (Google Fonts) |

---

## Project Structure

```
src/
├── components/
│   ├── BatchResultsTable.jsx   # Results table with stats bar and proportion chart
│   ├── Layout.jsx              # App shell — Navbar + page outlet
│   ├── Navbar.jsx              # Sticky nav with active route highlighting
│   ├── PageHeader.jsx          # Reusable page title block
│   ├── SentimentBadge.jsx      # Color-coded sentiment label (all 5 classes)
│   ├── Spinner.jsx             # Amber loading spinner
│   └── StatusMessage.jsx       # Inline error / info alert
├── hooks/
│   ├── useSingleAnalysis.js    # State + logic for single analysis
│   ├── useBatchAnalysis.js     # State + logic for batch analysis
│   └── useFileUpload.js        # State + logic for file upload
├── pages/
│   ├── SingleAnalysisPage.jsx  # Route: /
│   ├── BatchAnalysisPage.jsx   # Route: /batch
│   ├── FileUploadPage.jsx      # Route: /upload
│   └── NotFoundPage.jsx        # Route: *
├── services/
│   └── sentimentService.js     # All fetch() calls — single source of truth
├── App.jsx                     # Route tree
├── index.css                   # Design tokens + global styles
└── main.jsx                    # Entry point
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- SentimentIQ backend running on `http://localhost:8080`

### 🔗 SentimentIQ Backend Repository
- [Backend Repository](https://github.com/raphaelJ189/sentiment-analyzer-backend)

### Install & Run

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Run with Docker

### Prerequisites

- Docker installed and running
- SentimentIQ backend running and accessible

### Build the image

```
docker build -t sentimentiq-frontend .
```

### Run the container

```
docker run -p 80:80 sentimentiq-frontend
```

App is now available at `http://localhost`.

### Stop the container

```
docker ps
docker stop <container-id>
```

> **Note** — The frontend container serves the pre-built static files via Nginx. The API base URL (`http://localhost:8080`) is baked in at build time via `src/services/sentimentService.js`. If your backend runs on a different host or port in production, update the `BASE_URL` in that file before building the image.

---

## Pages

| Route | Mode | API Endpoint |
|---|---|---|
| `/` | Single text analysis | `POST /api/sentiment/analyze` |
| `/batch` | Multi-sentence batch | `POST /api/sentiment/batch` |
| `/upload` | File upload | `POST /api/sentiment/upload` |

---

## UI States

Every page handles all five states explicitly — no blank screens or broken layouts:

| State | Behaviour |
|---|---|
| Idle | Instructional prompt shown |
| Loading | Skeleton UI rendered — no layout shift |
| Success | Results displayed with animation |
| Error | Inline error message with details |
| Empty | Friendly empty state with guidance |

---

## Design System

All design tokens — colors, typography, spacing, border radii, and shadows — are defined as CSS custom properties inside `@theme {}` in `src/index.css`.

## Related
### 🔗 SentimentIQ Backend Repository
- [Backend Repository](https://github.com/raphaelJ189/sentiment-analyzer-backend)