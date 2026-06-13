const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

export async function callClaude(systemPrompt, userMessage) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    console.error("API Error:", err);
    throw new Error(err.error?.message || "API Error");
  }

  const data = await response.json();
  return data.content[0].text;
}

export const PROMPTS = {
  jobMatch: `You are a Job Market Intelligence AI. Analyze job listings and candidate profiles.
Provide concise, actionable insights. Format responses with clear sections.
Focus on: match percentage, skill gaps, salary expectations, career advice.`,

  resumeAnalyzer: `You are an expert resume analyzer and career coach. 
Analyze resumes critically and provide: 
1. Overall score (0-100)
2. Top 3 strengths
3. Top 3 improvements needed
4. ATS optimization tips
5. Recommended job titles to target
Be specific and actionable. Format clearly.`,

  marketTrends: `You are a Job Market Data Analyst specializing in tech industry trends.
Provide data-driven insights about: hiring trends, in-demand skills, salary ranges, 
company growth signals, and geographic hotspots. Be concise and specific.`,

  salaryPredictor: `You are a Compensation Intelligence Analyst with deep knowledge of tech salaries globally.
Provide salary predictions with: base range, total comp estimate, negotiation tips,
factors affecting pay, and market positioning advice. Include data context.`,

  careerPath: `You are a Career Strategy AI. Given a role and experience level,
map out realistic career paths, required skills for advancement, timeline expectations,
and actionable next steps. Be encouraging but realistic.`,
};