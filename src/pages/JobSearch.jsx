import { useState } from "react";
import { callClaude, PROMPTS } from "../services/claudeAPI";

const SAMPLE_JOBS = [
  {
    id: 1,
    title: "Senior AI Engineer",
    company: "OpenAI",
    location: "San Francisco, CA",
    type: "Hybrid",
    salary: "$250K–$350K",
    skills: ["Python", "LLMs", "PyTorch", "RLHF"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "Stripe",
    location: "Remote",
    type: "Remote",
    salary: "$180K–$240K",
    skills: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Data Scientist",
    company: "Netflix",
    location: "Los Angeles, CA",
    type: "On-site",
    salary: "$200K–$280K",
    skills: ["Python", "ML", "Spark", "SQL"],
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Platform Engineer",
    company: "Cloudflare",
    location: "Remote",
    type: "Remote",
    salary: "$160K–$220K",
    skills: ["Kubernetes", "Go", "Terraform", "AWS"],
    posted: "5 days ago",
  },
];

export default function JobSearch() {
  const [query, setQuery] = useState("");
  const [profile, setProfile] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("All");

  const filtered = SAMPLE_JOBS.filter(j =>
    filter === "All" ? true : j.type === filter
  ).filter(j =>
    query ? j.title.toLowerCase().includes(query.toLowerCase()) ||
            j.company.toLowerCase().includes(query.toLowerCase()) ||
            j.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
    : true
  );

  const analyzeMatch = async (job) => {
    if (!profile.trim()) {
      alert("Please enter your profile/skills first!");
      return;
    }
    setSelectedJob(job);
    setLoading(true);
    setAnalysis("");
    try {
      const result = await callClaude(
        PROMPTS.jobMatch,
        `Job: ${job.title} at ${job.company}\nRequired Skills: ${job.skills.join(", ")}\nSalary: ${job.salary}\n\nCandidate Profile: ${profile}\n\nAnalyze the match. Give: 1) Match % 2) Key strengths 3) Skill gaps 4) Application tips 5) Salary negotiation advice`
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
        <div className="page-title">Job Search + AI Match</div>
        <div className="page-subtitle">Find roles and instantly analyze your fit with AI</div>
      </div>

      {/* Profile Input */}
      <div className="card section">
        <div className="card-title">Your Profile — Required for AI Match Analysis</div>
        <div className="form-row">
          <label className="label">Paste your skills, experience, or resume summary</label>
          <textarea
            className="input textarea"
            placeholder="e.g. 5 years of Python, built ML pipelines at a startup, familiar with React, PostgreSQL, deployed models on AWS..."
            value={profile}
            onChange={e => setProfile(e.target.value)}
          />
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <input
          className="input"
          style={{ maxWidth: 300 }}
          placeholder="Search jobs, companies, skills..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {["All", "Remote", "Hybrid", "On-site"].map(f => (
          <button
            key={f}
            className={`btn ${filter === f ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--mono)" }}>
          {filtered.length} roles
        </span>
      </div>

      <div className="grid-2 section">
        {/* Job Listings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map(job => (
            <div
              key={job.id}
              className="job-card"
              style={{ borderColor: selectedJob?.id === job.id ? "var(--accent)" : undefined }}
            >
              <div className="job-title">{job.title}</div>
              <div className="job-company">{job.company}</div>
              <div className="job-meta">
                <span className="job-meta-item">📍 {job.location}</span>
                <span className="job-meta-item">💰 {job.salary}</span>
                <span className="job-meta-item">🕐 {job.posted}</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "12px 0" }}>
                {job.skills.map(s => <span key={s} className="tag tag-cyan">{s}</span>)}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span className={`tag ${job.type === "Remote" ? "tag-success" : "tag-accent"}`}>{job.type}</span>
                <button className="btn btn-primary" style={{ padding: "6px 14px", fontSize: 13 }} onClick={() => analyzeMatch(job)}>
                  ⚡ AI Match
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, color: "var(--text-muted)" }}>
              No jobs match your search.
            </div>
          )}
        </div>

        {/* Analysis Panel */}
        <div className="card" style={{ position: "sticky", top: 20, alignSelf: "flex-start" }}>
          {!selectedJob && !loading && (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>◎</div>
              <div>Click "AI Match" on any job<br />to see your compatibility analysis</div>
            </div>
          )}
          {loading && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div className="loading-dots" style={{ justifyContent: "center", marginBottom: 12 }}>
                <span/><span/><span/>
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Analyzing your match...</div>
            </div>
          )}
          {selectedJob && analysis && !loading && (
            <>
              <div className="card-title">Match Analysis</div>
              <div style={{ marginBottom: 16 }}>
                <div className="job-title">{selectedJob.title}</div>
                <div className="job-company">{selectedJob.company}</div>
              </div>
              <div className="ai-response">
                <div className="ai-response-text">{analysis}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
