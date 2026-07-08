# AI Study Notes Summarizer

AI Study Notes Summarizer is a full-stack web app for turning pasted notes or uploaded PDFs into structured study material. It extracts text from PDFs, sends the content to Google's Gemini API, and returns a title, summary, key points, important terms, and multiple-choice quiz questions.

## Features

- Paste study notes with character and word counters.
- Upload PDF notes with file type, size, and extraction validation.
- Choose Easy, Medium, or Hard output difficulty.
- Gemini-powered structured JSON generation.
- Progress messages instead of a spinner.
- Results page with copy buttons for every section.
- Export generated study material as TXT or PDF.
- Responsive, accessible student-focused interface.
- Modular Express backend with validation, upload handling, PDF extraction, Gemini service, and centralized errors.

## Architecture

The app is split into a Vite React client and an Express API server.

- `client` handles input modes, validation, API calls, result rendering, copy-to-clipboard, and exports.
- `server` exposes `POST /api/summarize`, validates text or PDF input, extracts PDF text with `pdf-parse`, builds a dedicated prompt, calls Gemini through `@google/genai`, validates the model JSON, and returns the structured result.

## Folder Structure

```text
study-notes-ai/
  client/
    src/
      components/
      hooks/
      pages/
      services/
      styles/
      utils/
  server/
    config/
    controllers/
    middleware/
    prompts/
    routes/
    services/
    utils/
  README.md
```

## Installation

Install dependencies for the root helper scripts, server, and client:

```bash
npm install
npm run install:all
```

You can also install each app separately:

```bash
npm install --prefix server
npm install --prefix client
```

## Environment Variables

Create `server/.env`:

```bash
GEMINI_API_KEY=
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Create `client/.env`:

```bash
VITE_API_URL=http://localhost:5000/api
```

`CLIENT_ORIGIN` is optional for local development. In production, set it to the deployed Vercel URL.

## Running Locally

Start both apps from the project root:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

The client runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

## API

### `POST /api/summarize`

Accepts either JSON:

```json
{
  "text": "Your study notes...",
  "difficulty": "medium"
}
```

Or `multipart/form-data`:

```text
file: notes.pdf
difficulty: medium
```

Returns:

```json
{
  "title": "",
  "summary": "",
  "keyPoints": [],
  "importantTerms": [
    {
      "term": "",
      "definition": ""
    }
  ],
  "quiz": [
    {
      "question": "",
      "options": ["", "", "", ""],
      "correctAnswer": ""
    }
  ]
}
```

## Deployment

### Backend on Render

1. Create a new Web Service from the repository.
2. Set the root directory to `server`.
3. Use `npm install` as the build command.
4. Use `npm start` as the start command.
5. Add environment variables:
   - `GEMINI_API_KEY`
   - `PORT`
   - `CLIENT_ORIGIN` with your Vercel URL

### Frontend on Vercel

1. Create a new Vercel project from the repository.
2. Set the root directory to `client`.
3. Set `VITE_API_URL` to your Render API URL plus `/api`.
4. Deploy with the default Vite build command.

## Future Improvements

- User accounts and saved study sets.
- Streaming progress from the server.
- OCR support for scanned PDFs.
- Flashcard export.
- Subject-specific prompt presets.
