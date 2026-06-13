# 🚀 AI-Powered Job Market Intelligence Platform
### Complete Beginner's Guide — Build in VS Code

---

## 📦 What You're Building

A full React web app with 5 AI-powered pages:
- **Dashboard** — Live market stats + AI market pulse
- **Job Search** — Browse jobs + AI match analysis
- **Resume Analyzer** — Paste resume → get AI score, tips, ATS feedback
- **Market Trends** — Ask any market question, get AI insights
- **Salary Predictor** — Enter your role → get salary range + negotiation tips

All AI features are powered by Claude (Anthropic API).

---

## 🧰 STEP 1 — Install the Tools You Need

### A) Install Node.js
Node.js lets your computer run JavaScript projects.

1. Go to **https://nodejs.org**
2. Download the **LTS version** (Long Term Support — the stable one)
3. Run the installer, click Next → Next → Finish
4. Verify it worked: open a terminal and type:
   ```
   node --version
   ```
   You should see something like `v20.x.x` ✅

### B) Install VS Code (if not already)
1. Go to **https://code.visualstudio.com**
2. Download and install for your OS
3. Open VS Code

### C) Get Your Anthropic API Key
1. Go to **https://console.anthropic.com/**
2. Sign up / Log in
3. Click **"API Keys"** in the left sidebar
4. Click **"Create Key"** → give it a name → Copy it
5. Save it somewhere safe (you'll need it in Step 3)

---

## 📁 STEP 2 — Set Up the Project

### Open the terminal in VS Code
- Press **Ctrl + `** (backtick) — this opens the integrated terminal
- OR go to **View → Terminal**

### Create a new Vite + React project
Copy-paste these commands one by one:

```bash
npm create vite@latest job-market-platform -- --template react
cd job-market-platform
npm install
```

You now have a blank React project! 

### Replace all the files
You received a folder called `job-market-platform` with all the source files.  
Copy the following files INTO your new project:

```
COPY THESE FILES:
├── src/
│   ├── App.jsx          ← Main app with navigation
│   ├── App.css          ← All styling
│   ├── main.jsx         ← Entry point
│   ├── services/
│   │   └── claudeAPI.js ← AI connection
│   └── pages/
│       ├── Dashboard.jsx
│       ├── JobSearch.jsx
│       ├── ResumeAnalyzer.jsx
│       ├── MarketTrends.jsx
│       └── SalaryPredictor.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔑 STEP 3 — Add Your API Key

1. In your project root folder, create a new file called **`.env`**
   (Note: it starts with a dot, no extension)
   
2. Add this line to the `.env` file:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-YOUR-KEY-HERE
   ```
   Replace `sk-ant-YOUR-KEY-HERE` with the key you copied from Anthropic.

3. Save the file.

⚠️ **IMPORTANT:** Never share your `.env` file or push it to GitHub.
The `.gitignore` file already prevents this.

---

## ▶️ STEP 4 — Run the App

In the VS Code terminal, type:
```bash
npm run dev
```

You'll see output like:
```
  ➜  Local:   http://localhost:5173/
```

Open your browser and go to **http://localhost:5173**

🎉 **Your app is running!**

---

## 🗂️ STEP 5 — Understanding the File Structure

```
job-market-platform/
├── src/                        ← All your source code lives here
│   ├── main.jsx                ← Starts the React app
│   ├── App.jsx                 ← Sidebar + page routing
│   ├── App.css                 ← All visual styles
│   ├── services/
│   │   └── claudeAPI.js        ← Sends requests to Claude AI
│   └── pages/
│       ├── Dashboard.jsx       ← Home page with stats
│       ├── JobSearch.jsx       ← Job listings + AI matching
│       ├── ResumeAnalyzer.jsx  ← Resume scoring
│       ├── MarketTrends.jsx    ← AI market analysis
│       └── SalaryPredictor.jsx ← Salary predictions
├── index.html                  ← The single HTML page
├── vite.config.js              ← Development server config
├── package.json                ← Project dependencies
├── .env                        ← Your secret API key (you create this)
└── .gitignore                  ← Files to never share
```

---

## 🔍 STEP 6 — How the AI Works (Simple Explanation)

When you click an AI button (like "⚡ AI Match"), here's what happens:

```
You Click Button
      ↓
React component calls callClaude() in claudeAPI.js
      ↓
Your browser sends a request to Anthropic's servers
(including your API key and the question)
      ↓
Claude AI reads the context + your input
      ↓
Claude sends back a text response
      ↓
React displays the response on screen
```

The key file is `src/services/claudeAPI.js` — it contains:
- **callClaude()** — the function that talks to the API
- **PROMPTS** — the "personality instructions" given to Claude for each feature

---

## 🎨 STEP 7 — Customizing the App

### Change colors
Open `src/App.css` and look for the `:root` section at the top:
```css
:root {
  --accent: #6366f1;       ← Main purple color
  --accent-2: #06b6d4;     ← Cyan accent
  --bg-primary: #0a0a0f;   ← Background (dark)
}
```
Change any hex color code to whatever you like!

### Add more job listings
Open `src/pages/JobSearch.jsx` and find `SAMPLE_JOBS`:
```js
const SAMPLE_JOBS = [
  {
    title: "Your New Job Title",
    company: "Company Name",
    location: "City or Remote",
    type: "Remote",           // Remote, Hybrid, or On-site
    salary: "$100K–$150K",
    skills: ["Skill1", "Skill2"],
    posted: "1 day ago",
  },
  // Add more here...
]
```

### Change AI behavior
Open `src/services/claudeAPI.js` and edit the `PROMPTS` object.
For example, to make the resume analyzer stricter:
```js
resumeAnalyzer: `You are a harsh but fair resume critic...`
```

---

## 🧪 STEP 8 — Test Each Feature

### Dashboard
1. Click **"⚡ Get Market Pulse"** → Claude gives a market summary

### Job Search
1. Type your skills in the profile box (e.g. "5 years Python, React, AWS")
2. Click **"⚡ AI Match"** on any job card
3. See your match analysis appear on the right

### Resume Analyzer
1. Click **"Load Example"** to use a sample resume
2. Click **"⚡ Analyze Resume"**
3. OR click **"🗺️ Career Paths"** for career path suggestions

### Market Trends
1. Click any preset topic button
2. OR type your own question and click **"Ask AI"**

### Salary Predictor
1. Select Role + Experience Level
2. Optionally add location, company size, skills
3. Click **"💰 Predict My Salary"**

---

## ⚠️ Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| Blank white screen | Files not replaced correctly | Check all src/ files are in place |
| "Cannot find module" | npm packages missing | Run `npm install` again |
| AI returns error text | API key missing/wrong | Check your `.env` file |
| "localhost refused to connect" | Server not running | Run `npm run dev` |
| 401 Unauthorized | Wrong API key | Double-check key in `.env` |
| CORS error | API key issue | Make sure header `anthropic-dangerous-direct-browser-access: true` is set |

---

## 🚀 STEP 9 — Build for Production (Optional)

When you're ready to share your app:

```bash
npm run build
```

This creates a `dist/` folder with optimized files you can deploy to:
- **Vercel** (free, easiest): https://vercel.com
- **Netlify** (free): https://netlify.com
- **GitHub Pages**: https://pages.github.com

---

## 💡 Ideas to Expand the App

Once you're comfortable, try adding:

1. **Real job data** — Connect to a jobs API like Adzuna or RemoteOK
2. **User accounts** — Add login with Firebase or Supabase
3. **Save favorites** — Let users bookmark jobs
4. **Interview prep** — Add a page where Claude generates interview questions
5. **Cover letter generator** — AI-writes cover letters based on job + resume
6. **Email alerts** — Send users matching jobs via email

---

## 📚 Learning Resources

- **React basics**: https://react.dev/learn
- **Vite docs**: https://vitejs.dev/guide
- **Anthropic docs**: https://docs.anthropic.com
- **CSS variables**: https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **JavaScript fetch API**: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

---

## 🗺️ Project Summary

```
Tech Stack:
  • React 18       → UI components
  • Vite           → Development server  
  • Vanilla CSS    → Styling (no extra libraries)
  • Anthropic API  → Claude AI (claude-sonnet-4-6)
  • Fetch API      → HTTP requests to Claude
  
Pages: Dashboard, Job Search, Resume Analyzer, Market Trends, Salary Predictor
AI Features: 5 distinct AI-powered analyses
Files: ~10 source files, ~800 lines of code total
```

Happy building! 🎉
