import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [issueKey, setIssueKey] = useState("");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setPlan(null);
    setLoading(true);
    try {
      const response = await fetch("/api/test-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueKey })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate a test plan.");
      setPlan(data);
    } catch (requestError) {
      setError(requestError.message || "Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <header className="header"><div className="brand-mark">T</div><span>Test Plan Studio</span></header>
      <section className="intro">
        <p className="eyebrow">QA WORKSPACE</p>
        <h1>Turn a Jira issue into a test plan.</h1>
        <p className="subtitle">Enter an issue key to create a structured draft for human review.</p>
      </section>
      <section className="panel">
        <form onSubmit={submit}>
          <label htmlFor="issueKey">Jira issue key</label>
          <div className="form-row">
            <input id="issueKey" value={issueKey} onChange={(event) => setIssueKey(event.target.value)} placeholder="e.g. QA-123" autoComplete="off" disabled={loading} />
            <button type="submit" disabled={loading || !issueKey.trim()}>{loading ? "Generating..." : "Generate plan"}</button>
          </div>
        </form>
        {loading && <p className="notice">Retrieving the Jira issue and preparing your draft…</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </section>
      {plan && <section className="result">
        <div className="result-heading">
          <div><p className="eyebrow">DRAFT TEST PLAN</p><h2>{plan.issueKey}{plan.issueTitle ? ` · ${plan.issueTitle}` : ""}</h2></div>
          <a href={plan.source} target="_blank" rel="noreferrer">Open Jira issue ↗</a>
        </div>
        <pre>{plan.plan}</pre>
      </section>}
      <footer>Generated plans are drafts. Review before approval.</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
