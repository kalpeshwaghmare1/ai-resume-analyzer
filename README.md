# AI Resume Analyzer

An intelligent, AI-powered Resume ATS (Applicant Tracking System) Analyzer built with React, Vite, TailwindCSS, and Google Gemini API. This tool helps job seekers optimize their resumes by extracting text from PDFs and using AI to provide actionable feedback, ATS scoring, and keyword analysis.

## Features
- **PDF Resume Parsing**: Extracts text directly from uploaded PDF resumes locally in the browser.
- **AI-Powered Analysis**: Uses Google Gemini to analyze resume content against modern ATS standards.
- **ATS Score Breakdown**: Get a detailed breakdown of your resume's keywords, structure, format, and readability.
- **Actionable Recommendations**: Receive priority-based suggestions to improve your resume.
- **Export to PDF**: Export your personalized resume report as a clean, professionally formatted PDF.
- **Privacy-First**: No data is sent to external servers for parsing; it is handled entirely within your browser before calling the AI API.

## Screenshots

### Landing Page
![Landing Page](screenshots/landing-page.png)

### ATS Dashboard
![ATS Dashboard](screenshots/ats-dashboard.png)

### Keyword Analysis
![Keyword Analysis](screenshots/keyword-analysis.png)

### Actionable Recommendations
![Actionable Recommendations](screenshots/actionable-recommendations.png)

## Tech Stack
- **Frontend**: React 19, React Router v7
- **Styling**: TailwindCSS 3 (with custom CSS variables for easy theming)
- **PDF Parsing**: PDF.js (`pdfjs-dist`)
- **AI Engine**: Google Gemini GenAI SDK (`@google/genai`)
- **Charts**: Recharts
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key

### Installation

1. Clone the repository
```bash
git clone https://github.com/kalpeshwaghmare1/ai-resume-analyzer.git
cd ai-resume-analyzer
```

2. Install dependencies
```bash
npm install
# or yarn install / pnpm install
```

3. Set up environment variables
Create a `.env` file in the `frontend` directory and add your Google Gemini API Key:
```env
VITE_GEMINI_API_KEY=your_api_key_here
```

4. Start the development server
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Designed & Developed by
**Kalpesh Waghmare**
- GitHub: [@kalpeshwaghmare1](https://github.com/kalpeshwaghmare1)

## License
This project is licensed under the MIT License.
