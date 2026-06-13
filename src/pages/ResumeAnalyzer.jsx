import { useState } from "react";
import { callClaude, PROMPTS } from "../services/claudeAPI";

const EXAMPLE_RESUME = `John Doe | john@email.com | LinkedIn: linkedin.com/in/johndoe

EXPERIENCE
Software Engineer, TechCorp (2021–Present)
- Built REST APIs with Node.js serving 500K daily users
- Migrated legacy PHP app to React + TypeScript
- Reduced page load by 40% through performance optimization

Junior Developer, StartupXYZ (2019–2021)
- Developed features for e-commerce platform using Django
- Wrote unit tests, improved coverage from 40% to 78%

EDUCATION
B.S. Computer Science, State University, 2019

SKILLS
JavaScript, TypeScript, React, Node.js, Python, Django, PostgreSQL, AWS basics, Git`;

export default function ResumeAnalyzer() {
  const [resume, setResume] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!resume.trim()) { alert("Paste your resume text first!"); return; }
    setLoading(true);
    setAnalysis("");
    try {
      const prompt = `Resume:\n${resume}\n\n${targetRole ? `Target Role: ${targetRole}\n\n` : ""}Provide a comprehensive resume analysis with score, strengths, improvements, ATS tips, and recommended job titles.`;
      const result = await callClaude(PROMPTS.resumeAnalyzer, prompt);
      setAnalysis(result);
    } catch {
      setAnalysis("Error fetching analysis. Please check your API key.");
    }
    setLoading(false);
  };

  const getCareerPath = async () => {
    if (!resume.trim()) { alert("Paste your resume first!"); return; }
    setLoading(true);
    setAnalysis("");
    try {
      const result = await callClaude(
        PROMPTS.careerPath,
        `Based on this resume, suggest 3 possible career paths with required skills and 2-year roadmap:\n\n${resume}`
      );
      setAnalysis(result);
    } catch {
      setAnalysis("Error fetching analysis. Please check your API key.");
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Resume AI Analyzer</div>
        <div className="page-subtitle">Get instant AI feedback, ATS scores, and career path recommendations</div>
      </div>

      <div className="grid-2">
        {/* Input Side */}
        <div>
          <div className="card section">
            <div className="card-title">Paste Your Resume</div>
            <div className="form-row">
              <label className="label">Resume Text</label>
              <textarea
                className="input textarea"
                style={{ minHeight: 280 }}
                placeholder="Paste your resume text here..."
                value={resume}
                onChange={e => setResume(e.target.value)}
              />
            </div>
            <div className="form-row">
              <label className="label">Target Role (optional)</label>
              <input
                className="input"
                placeholder="e.g. Senior Product Manager, ML Engineer..."
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
              />
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={analyzeResume} disabled={loading}>
                {loading ? <span className="loading-dots"><span/><span/><span/></span> : "⚡ Analyze Resume"}
              </button>
              <button className="btn btn-secondary" onClick={getCareerPath} disabled={loading}>
                🗺️ Career Paths
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setResume(EXAMPLE_RESUME)}
              >
                Load Example
              </button>
            </div>
          </div>

          {/* Tips Card */}
          <div className="card">
            <div className="card-title">Resume Checklist</div>
            {[
              ["Quantified achievements (numbers, %)", true],
              ["Action verbs at start of each bullet", true],
              ["Skills section with relevant keywords", true],
              ["Consistent date formatting", true],
              ["ATS-friendly formatting (no tables/images)", false],
              ["Tailored for each application", false],
            ].map(([tip, done]) => (
              <div key={tip} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10, fontSize: 13 }}>
                <span style={{ color: done ? "var(--success)" : "var(--text-muted)", marginTop: 1 }}>
                  {done ? "✓" : "○"}
                </span>
                <span style={{ color: done ? "var(--text-secondary)" : "var(--text-muted)" }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Results Side */}
        <div className="card">
          <div className="card-title">AI Analysis Results</div>
          {!analysis && !loading && (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>▤</div>
              <div style={{ fontSize: 14 }}>Paste your resume and click Analyze<br />to get instant AI feedback</div>
            </div>
          )}
          {loading && (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div className="loading-dots" style={{ justifyContent: "center", marginBottom: 16 }}>
                <span/><span/><span/>
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Analyzing your resume with AI...</div>
            </div>
          )}
          {analysis && !loading && (
            <div className="ai-response" style={{ marginTop: 0 }}>
              <div className="ai-response-text">{analysis}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
