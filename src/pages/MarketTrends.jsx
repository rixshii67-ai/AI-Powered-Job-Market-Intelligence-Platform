import { useState } from "react";
import { callClaude, PROMPTS } from "../services/claudeAPI";

const TREND_DATA = [
  { category: "AI / Machine Learning", growth: 96, jobs: "142K", yoy: "+68%" },
  { category: "Cloud & Infrastructure", growth: 84, jobs: "310K", yoy: "+24%" },
  { category: "Cybersecurity", growth: 81, jobs: "280K", yoy: "+35%" },
  { category: "Data Engineering", growth: 78, jobs: "195K", yoy: "+31%" },
  { category: "Product Management", growth: 65, jobs: "220K", yoy: "+12%" },
  { category: "Frontend Development", growth: 60, jobs: "380K", yoy: "+9%" },
  { category: "Mobile (iOS/Android)", growth: 55, jobs: "160K", yoy: "+7%" },
  { category: "Blockchain / Web3", growth: 28, jobs: "42K", yoy: "-18%" },
];

const REGIONS = [
  { city: "San Francisco", roles: "84K", avgSalary: "$198K", hot: "AI/ML" },
  { city: "New York", roles: "96K", avgSalary: "$172K", hot: "Fintech" },
  { city: "Seattle", roles: "71K", avgSalary: "$184K", hot: "Cloud" },
  { city: "Austin", roles: "48K", avgSalary: "$148K", hot: "DevOps" },
  { city: "Remote (US)", roles: "220K", avgSalary: "$156K", hot: "Full Stack" },
  { city: "Bengaluru", roles: "195K", avgSalary: "$32K", hot: "AI/Cloud" },
];

const TOPICS = [
  "AI/ML hiring trends 2025",
  "Remote work job market outlook",
  "Emerging skills in high demand",
  "Tech layoffs vs. hiring surge analysis",
  "Best cities for software engineers",
  "Junior developer job market",
];

export default function MarketTrends() {
  const [selectedTopic, setSelectedTopic] = useState("");
  const [customQuery, setCustomQuery] = useState("");
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);

  const getInsights = async (topic) => {
    const q = topic || customQuery;
    if (!q) return;
    setSelectedTopic(q);
    setLoading(true);
    setInsights("");
    try {
      const result = await callClaude(
        PROMPTS.marketTrends,
        `Provide detailed market intelligence on: "${q}". Include specific data points, trends, top companies hiring, required skills, and actionable advice for job seekers. Be specific and current.`
      );
      setInsights(result);
    } catch {
      setInsights("Error fetching insights. Check your API key.");
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Market Trends</div>
        <div className="page-subtitle">AI-powered intelligence on hiring patterns and industry movements</div>
      </div>

      <div className="grid-2 section">
        {/* Growth Chart */}
        <div className="card">
          <div className="card-title">Sector Hiring Momentum</div>
          {TREND_DATA.map(t => (
            <div key={t.category} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span>{t.category}</span>
                <div style={{ display: "flex", gap: 10 }}>
                  <span style={{ fontFamily: "var(--mono)", color: "var(--text-muted)", fontSize: 11 }}>{t.jobs}</span>
                  <span style={{
                    fontFamily: "var(--mono)", fontSize: 11,
                    color: t.yoy.startsWith("+") ? "var(--success)" : "var(--danger)"
                  }}>{t.yoy}</span>
                </div>
              </div>
              <div className="trend-bar">
                <div className="trend-bar-fill" style={{ width: `${t.growth}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Regional Hotspots */}
        <div className="card">
          <div className="card-title">Geographic Hotspots</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {REGIONS.map(r => (
              <div key={r.city} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "12px 14px", background: "var(--bg-primary)",
                borderRadius: "var(--radius-sm)", border: "1px solid var(--border)"
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{r.city}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--mono)" }}>
                    {r.roles} open roles · avg {r.avgSalary}
                  </div>
                </div>
                <span className="tag tag-accent">{r.hot}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Engine */}
      <div className="card section">
        <div className="card-title">AI Trend Intelligence</div>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>
          Select a topic or ask your own question to get AI-powered market analysis.
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {TOPICS.map(t => (
            <button
              key={t}
              className={`btn btn-secondary ${selectedTopic === t ? "btn-primary" : ""}`}
              style={{ fontSize: 12, padding: "6px 12px" }}
              onClick={() => getInsights(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <input
            className="input"
            placeholder="Ask about any job market topic..."
            value={customQuery}
            onChange={e => setCustomQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && getInsights()}
          />
          <button className="btn btn-primary" onClick={() => getInsights()} disabled={loading || !customQuery}>
            {loading ? "..." : "Ask AI"}
          </button>
        </div>

        {loading && (
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--text-muted)", fontSize: 13 }}>
            <span className="loading-dots"><span/><span/><span/></span>
            Fetching market intelligence...
          </div>
        )}
        {insights && !loading && (
          <div className="ai-response">
            <div className="ai-response-text">{insights}</div>
          </div>
        )}
      </div>
    </div>
  );
}
