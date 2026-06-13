import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import JobSearch from "./pages/JobSearch";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import MarketTrends from "./pages/MarketTrends";
import SalaryPredictor from "./pages/SalaryPredictor";
import "./App.css";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "search", label: "Job Search", icon: "◎" },
  { id: "resume", label: "Resume AI", icon: "▤" },
  { id: "trends", label: "Market Trends", icon: "△" },
  { id: "salary", label: "Salary Intel", icon: "◈" },
];

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard onNavigate={setActivePage} />;
      case "search": return <JobSearch />;
      case "resume": return <ResumeAnalyzer />;
      case "trends": return <MarketTrends />;
      case "salary": return <SalaryPredictor />;
      default: return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">◈</span>
          <div>
            <div className="brand-name">JobIntel</div>
            <div className="brand-sub">AI Market Intelligence</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="ai-badge">⚡ Powered by Claude AI</div>
        </div>
      </aside>

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}
