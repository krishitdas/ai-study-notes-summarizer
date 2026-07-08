# 📚 AI Study Notes Summarizer

<p align="center">

Modern AI-powered study companion built with **React, Express.js, Google Gemini AI, and Vercel Serverless Functions**.

Upload lecture notes or PDFs and instantly generate structured study material including summaries, key concepts, important terms, and interactive quizzes.

</p>

---

## ✨ Features

- 📄 Upload PDF documents or paste study notes
- 🤖 AI-generated study guides powered by Google Gemini
- 📝 Intelligent summaries
- 📌 High-signal key points
- 📖 Important terms with definitions
- 🧠 Interactive multiple-choice quiz generation
- 🎯 Difficulty selection (Easy / Medium / Hard)
- 📋 Copy individual sections or the complete study guide
- 📄 Export generated notes as PDF
- 📝 Export generated notes as TXT
- 🌙 Premium dark UI with animated background
- ⚡ Production-ready Serverless deployment on Vercel

---

## 🚀 Live Demo

<details>

<summary>Click to view deployed application</summary>

**Live Website**

https://ai-study-notes-summarizer-one.vercel.app/

</details>

---

# 📷 Screenshots

## 🏠 Landing Page

The landing page provides a modern AI SaaS-inspired interface with a premium dark theme and animated background.

Users can:

- Paste study notes
- Upload PDF documents
- Choose AI difficulty level
- Generate complete study material

The application supports both **raw text input** and **PDF upload**, making it suitable for lecture notes, textbooks, research papers, and documentation.

<p align="center">
<img src="assets/home-page.png" width="900"/>
</p>

---

## 📑 AI Generated Study Guide

Once the AI finishes processing the uploaded content, the application automatically generates a structured study guide.

The output contains:

- AI-generated title
- Concise summary
- High-signal key points
- Copy buttons
- Export as TXT
- Export as PDF

This layout is designed for quick revision before exams.

<p align="center">
<img src="assets/results-page.png" width="900"/>
</p>

---

## 🧠 Important Terms & Interactive Quiz

To improve learning retention, the application automatically generates:

- Important technical terms
- Definitions for each concept
- AI-generated multiple-choice quiz
- Interactive answer selection
- Instant revision experience

This transforms passive reading into active learning.

<p align="center">
<img src="assets/quiz-page.png" width="900"/>
</p>

---

# 🏗️ Project Architecture

```
                    User

                      │

     Paste Notes / Upload PDF

                      │

                      ▼

             React + Vite Frontend

                      │

                Axios API Request

                      │

                      ▼

      Express.js Server (Serverless)

                      │

        ┌─────────────┴─────────────┐

        │                           │

   PDF Processing             Prompt Builder

        │                           │

        └─────────────┬─────────────┘

                      │

                Google Gemini API

                      │

          Structured JSON Response

                      │

                      ▼

        Interactive Study Guide UI
```

---

# ⚙️ How It Works

### Step 1

User uploads a PDF or pastes study notes.

↓

### Step 2

The backend validates the input.

↓

### Step 3

For PDFs:

- Multer stores the file in memory.
- pdf-parse extracts readable text.
- No files are stored permanently.

↓

### Step 4

The extracted text is converted into a carefully engineered prompt.

↓

### Step 5

Google Gemini generates structured JSON containing:

- Title
- Summary
- Key Points
- Important Terms
- Quiz

↓

### Step 6

The frontend renders an interactive study guide with export options.

---

# 🛠️ Tech Stack

## Frontend

- React 19
- Vite
- CSS Modules
- Framer Motion
- Axios
- jsPDF

---

## Backend

- Express.js
- Node.js
- Multer
- pdf-parse
- @napi-rs/canvas

---

## AI

- Google Gemini API
- Prompt Engineering
- JSON Schema Enforcement

---

## Deployment

- Vercel
- Vercel Serverless Functions

---

# 📁 Project Structure

```
AI Study Notes Summarizer

│

├── api/
│   └── index.js

│

├── client/
│   ├── src/
│   │
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   └── App.jsx

│

├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── prompts/
│   ├── routes/
│   ├── services/
│   └── utils/

│

├── assets/
│

├── vercel.json

└── README.md
```

---

# 🧩 Core Technologies Used

| Technology | Purpose |
|------------|----------|
| React | Frontend UI |
| Vite | Fast development & production build |
| Express.js | Backend REST API |
| Google Gemini API | AI study guide generation |
| Multer | In-memory PDF upload |
| pdf-parse | PDF text extraction |
| @napi-rs/canvas | Canvas implementation for PDF parsing on Vercel |
| Axios | Frontend ↔ Backend communication |
| Framer Motion | UI animations |
| jsPDF | PDF export |
| CSS Modules | Scoped component styling |
| Vercel | Production deployment |

---

# 🧠 AI Prompt Engineering

The application doesn't simply ask the AI to summarize text.

Instead, it builds a structured prompt that instructs Gemini to generate:

- Study title
- Summary
- Key concepts
- Important terminology
- Definitions
- Multiple-choice quiz

The backend also enforces a **strict JSON Schema**, ensuring predictable AI responses and preventing malformed outputs.

---

# 📄 PDF Processing Pipeline

```
PDF Upload

      │

      ▼

Multer (Memory Storage)

      │

      ▼

Magic Byte Validation

      │

      ▼

pdf-parse

      │

      ▼

Extracted Text

      │

      ▼

Gemini AI
```

No uploaded files are permanently stored.

---

# 🎨 UI Highlights

- Premium dark theme
- Modern AI SaaS inspired design
- Animated SVG background
- Responsive layout
- Glassmorphism inspired cards
- Smooth Framer Motion animations
- Interactive quiz cards
- Clean typography
- Optimized spacing and accessibility

---

# 🔒 Security

- Gemini API key stored securely as environment variable
- No API keys exposed to frontend
- PDF signature validation
- In-memory file handling
- Structured error handling
- JSON schema validation

---

# 🚀 Deployment

The application is deployed on **Vercel** using:

- React static frontend
- Express Serverless backend
- Vercel rewrites
- Environment Variables
- Serverless Functions

---

# 💡 Future Improvements

- User authentication
- Saved study history
- OCR for scanned PDFs
- Streaming AI responses
- Flashcards
- Spaced repetition
- Notes history
- Multi-language support
- Markdown export
- AI chat based on uploaded notes

---

# 📚 Learning Outcomes

This project demonstrates:

- Full Stack Development
- React Architecture
- Express.js Backend
- REST API Design
- Prompt Engineering
- Google Gemini Integration
- Serverless Deployment
- PDF Processing
- Modern UI Design
- Framer Motion Animations
- Environment Variable Management
- Production Deployment
- Error Handling
- JSON Schema Validation

---

# 👨‍💻 Author

**Krishit Das**

Computer Science Engineer

GitHub:
https://github.com/krishitdas

---

⭐ If you found this project useful, consider giving it a star.
