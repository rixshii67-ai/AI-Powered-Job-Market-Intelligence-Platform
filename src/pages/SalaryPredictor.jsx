import { useState } from "react";
import { callClaude, PROMPTS } from "../services/claudeAPI";

const ROLES = [
  "Software Engineer", "Senior Software Engineer", "Staff Engineer", "Principal Engineer",
  "Data Scientist", "ML Engineer", "AI Researcher", "Data Engineer",
  "Product Manager", "Senior PM", "DevOps Engineer", "Site Reliability Engineer",
  "Frontend Developer", "Backend Developer", "Full Stack Developer", "Mobile Developer",
  "UX Designer", "Engineering Manager", "VP of Engineering", "CTO",
];

const LOCATIONS = [
  "San Francisco, CA", "New York, NY", "Seattle, WA", "Austin, TX",
  "Boston, MA", "Chicago, IL", "Los Angeles, CA", "Remote (US)",
  "London, UK", "Berlin, Germany", "Toronto, Canada", "Bengaluru, India",
  "Singapore", "Amsterdam, Netherlands",
];

const EXPERIENCE_LEVELS = ["0–1 years", "1–3 years", "3–5 years", "5–8 years", "8–12 years", "12+ years"];

const COMPANY_SIZES = ["Startup (1–50)", "Scaleup (50–500)", "Mid-size (500–5K)", "Large (5K–50K)", "FAANG / Top Tech"];

export default function SalaryPredictor() {
  const [form, setForm] = useState({
    role: "", location: "", experience: "", companySize: "", skills: "", currentSalary: "",
  });
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const predict = async () => {
    if (!form.role || !form.experience) {
      alert("Please select at least a role and experience level.");
      return;
    }
    setLoading(true);
    setPrediction("");
    try {
      const prompt = `Role: ${form.role}
Location: ${form.location || "Remote/US"}
Experience: ${form.experience}
Company Size: ${form.companySize || "Not specified"}
Key Skills: ${form.skills || "Not specified"}
Current Salary: ${form.currentSalary || "Not disclosed"}

Predict salary with: base range, total comp (stock+bonus), percentile breakdown, negotiation strategy, and market positioning. Include specific numbers.`;
      const result = await callClaude(PROMPTS.salaryPredictor, prompt);
      setPrediction(result);
    } catch {
      setPrediction("Error. Please check your API key.");
    }
    setLoading(false);
  };

  const isReady = form.role && form.experience;

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-title">Salary Intelligence</div>
        <div className="page-subtitle">AI-powered compensation predictions and negotiation strategy</div>
      </div>

      <div className="grid-2">
        {/* Form */}
        <div>
          <div className="card section">
            <div className="card-title">Your Details</div>

            <div className="form-row">
              <label className="label">Role / Job Title *</label>
              <select className="input" value={form.role} onChange={e => update("role", e.target.value)}>
                <option value="">Select a role...</option>
                {ROLES.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>

            <div className="form-row-2">
              <div>
                <label className="label">Experience Level *</label>
                <select className="input" value={form.experience} onChange={e => update("experience", e.target.value)}>
                  <option value="">Select...</option>
                  {EXPERIENCE_LEVELS.map(e => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Location</label>
                <select className="input" value={form.location} onChange={e => update("location", e.target.value)}>
                  <option value="">Select location...</option>
                  {LOCATIONS.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <label className="label">Company Size</label>
              <select className="input" value={form.companySize} onChange={e => update("companySize", e.target.value)}>
                <option value="">Select size...</option>
                {COMPANY_SIZES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-row">
              <label className="label">Key Skills (optional)</label>
              <input
                className="input"
                placeholder="e.g. Python, Kubernetes, LLMs, Go..."
                value={form.skills}
                onChange={e => update("skills", e.target.value)}
              />
            </div>

            <div className="form-row">
              <label className="label">Current Salary (optional — helps calibrate)</label>
              <input
                className="input"
                placeholder="e.g. $120,000 or ₹18 LPA"
                value={form.currentSalary}
                onChange={e => update("currentSalary", e.target.value)}
              />
            </div>

            <button className="btn btn-primary" onClick={predict} disabled={loading || !isReady} style={{ width: "100%" }}>
              {loading
                ? <span className="loading-dots"><span/><span/><span/></span>
                : "💰 Predict My Salary"}
            </button>
          </div>

          {/* Reference Card */}
          <div className="card">
            <div className="card-title">Salary Benchmarks — US Tech 2025</div>
            {[
              ["Junior SWE", "$95K–$140K", "+equity"],
              ["Mid SWE", "$140K–$200K", "+equity"],
              ["Senior SWE", "$200K–$280K", "+equity"],
              ["Staff / Principal", "$280K–$450K", "heavy equity"],
              ["EM / Director", "$220K–$400K", "+equity+bonus"],
              ["ML Engineer", "$180K–$320K", "+equity"],
            ].map(([role, range, note]) => (
              <div key={role} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 13
              }}>
                <span style={{ color: "var(--text-secondary)" }}>{role}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>{range}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="card">
          <div className="card-title">AI Compensation Analysis</div>
          {!prediction && !loading && (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>◈</div>
              <div style={{ fontSize: 14 }}>
                Fill in your details and click<br />"Predict My Salary" to get<br />AI-powered compensation insights
              </div>
            </div>
          )}
          {loading && (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div className="loading-dots" style={{ justifyContent: "center", marginBottom: 16 }}>
                <span/><span/><span/>
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Analyzing compensation data...</div>
            </div>
          )}
          {prediction && !loading && (
            <div className="ai-response" style={{ marginTop: 0 }}>
              <div className="ai-response-text">{prediction}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
