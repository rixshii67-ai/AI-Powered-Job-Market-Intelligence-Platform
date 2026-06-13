import { useState } from "react";
import { callClaude, PROMPTS } from "../services/claudeAPI";

const QUICK_STATS = [
  { label: "Open Roles", value: "2.4M", change: "+12%", dir: "up" },
  { label: "Avg Salary", value: "$124K", change: "+8%", dir: "up" },
  { label: "Remote Jobs", value: "38%", change: "+5%", dir: "up" },
  { label: "Hiring Freeze", value: "14%", change: "-3%", dir: "down" },
];

const HOT_SKILLS = [
  { skill: "AI/ML Engineering", demand: 94 },
  { skill: "LLM Fine-tuning", demand: 88 },
  { skill: "Cloud Architecture", demand: 82 },
  { skill: "Data Engineering", demand: 79 },
  { skill: "DevOps / SRE", demand: 74 },
  { skill: "React / Next.js", demand: 68 },
];

const RECENT_INSIGHTS = [
  { company: "Google", role: "Senior SWE", salary: "$280K–$380K", tag: "Hot" },
  { company: "Anthropic", role: "ML Researcher", salary: "$300K–$500K", tag: "Trending" },
  { company: "Stripe", role: "Backend Engineer", salary: "$200K–$280K", tag: "New" },
];

export default function Dashboard({ onNavigate }) {
  const [aiTip, setAiTip] = useState("");
  const [loading, setLoading] = useState(false);

  const getMarketPulse = async () => {
    setLoading(true);
    setAiTip("");
    try {
      const tip = await callClaude(
        PROMPTS.marketTrends,
        "Give me a 3-sentence market pulse summary for tech job seekers right now in 2025. Include the top opportunity and top risk."
      );
      setAiTip(tip);
    } catch {
      setAiTip("Unable to fetch AI insights. Check your API key in the .env file.");
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Market Intelligence</div>
        <div className="page-subtitle">Real-time AI analysis of the tech job landscape</div>
      </div>

      {/* Stats */}
      <div className="grid-4 section">
        {QUICK_STATS.map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-change ${s.dir}`}>{s.change} vs last month</div>
          </div>
        ))}
      </div>

      <div className="grid-2 section">
        {/* Hot Skills */}
        <div className="card">
          <div className="card-title">Top Demanded Skills</div>
          {HOT_SKILLS.map(s => (
            <div key={s.skill} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span>{s.skill}</span>
                <span style={{ fontFamily: "var(--mono)", color: "var(--accent)" }}>{s.demand}%</span>
              </div>
              <div className="trend-bar">
                <div className="trend-bar-fill" style={{ width: `${s.demand}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* AI Market Pulse */}
        <div className="card">
          <div className="card-title">AI Market Pulse</div>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.6 }}>
            Get an instant AI-powered summary of what's happening in the job market right now.
          </p>
          <button className="btn btn-primary" onClick={getMarketPulse} disabled={loading}>
            {loading ? <span className="loading-dots"><span/><span/><span/></span> : "⚡ Get Market Pulse"}
          </button>
          {aiTip && (
            <div className="ai-response">
              <div className="ai-response-text">{aiTip}</div>
            </div>
          )}

          <hr className="divider" />
          <div className="card-title">Recent Hot Roles</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {RECENT_INSIGHTS.map(r => (
              <div key={r.company} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{r.company} — {r.role}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--mono)" }}>{r.salary}</div>
                </div>
                <span className={`tag ${r.tag === "Hot" ? "tag-warning" : r.tag === "Trending" ? "tag-accent" : "tag-success"}`}>
                  {r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-title">Quick Actions</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { label: "🔍 Search Jobs", page: "search" },
            { label: "📄 Analyze Resume", page: "resume" },
            { label: "📈 View Trends", page: "trends" },
            { label: "💰 Predict Salary", page: "salary" },
          ].map(action => (
            <button key={action.page} className="btn btn-secondary" onClick={() => onNavigate(action.page)}>
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
