
import { useMemo, useState } from "react";
import "./AIAssistant.css";

function AIAssistant({ companies = [], onBack }) {
  const [activeTab, setActiveTab] = useState("chat");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm FileSure AI. 🤖 Ask me about your company database, company statistics, states, statuses or incorporation years."
    }
  ]);
  const [prompt, setPrompt] = useState("");
  const [artStyle, setArtStyle] = useState("Cosmic");
  const [generated, setGenerated] = useState(false);

  const stats = useMemo(() => {
    const active = companies.filter(
      c => (c.status || "").toLowerCase().includes("active")
    ).length;

    return {
      total: companies.length,
      active,
      other: companies.length - active,
      states: new Set(companies.map(c => c.state).filter(Boolean)).size
    };
  }, [companies]);

  function answerQuestion(input) {
    const q = input.toLowerCase().trim();

    if (!q) return "Please enter a question.";

    if (q.includes("how many") || q.includes("total companies") || q.includes("database")) {
      return `Your FileSure database currently contains ${stats.total} company records, ${stats.active} active records and ${stats.other} other or inactive records across ${stats.states} states.`;
    }

    if (q.includes("active")) {
      const results = companies.filter(c =>
        (c.status || "").toLowerCase().includes("active")
      );

      return `I found ${results.length} active company records.\n\n${results.slice(0, 8).map(c => `• ${c.name} — ${c.state || "State unavailable"}`).join("\n")}${results.length > 8 ? "\n\nShowing the first 8 records." : ""}`;
    }

    if (q.includes("inactive") || q.includes("strike off") || q.includes("other status")) {
      const results = companies.filter(c =>
        !((c.status || "").toLowerCase().includes("active"))
      );

      return `I found ${results.length} other or inactive company records.\n\n${results.slice(0, 8).map(c => `• ${c.name} — ${c.status || "Unknown"}`).join("\n")}`;
    }

    if (q.includes("state") && (q.includes("how many") || q.includes("list") || q.includes("registered"))) {
      const counts = {};

      companies.forEach(c => {
        const state = c.state || "Unknown";
        counts[state] = (counts[state] || 0) + 1;
      });

      return `Company records by state:\n\n${Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([state, count]) => `• ${state}: ${count}`)
        .join("\n")}`;
    }

    if (q.includes("2023") || q.includes("2024") || q.includes("2025") || q.includes("2022")) {
      const year = q.match(/\b20\d{2}\b/)?.[0];

      if (year) {
        const results = companies.filter(c =>
          (c.incorporated || "").startsWith(year)
        );

        return `I found ${results.length} companies incorporated in ${year}.\n\n${results.slice(0, 8).map(c => `• ${c.name} — ${c.incorporated}`).join("\n")}`;
      }
    }

    if (q.includes("compare")) {
      return "You can compare up to three companies using the Compare feature on your FileSure dashboard. Select companies in search results and open the comparison tool.";
    }

    if (q.includes("duplicate")) {
      return "FileSure includes a Duplicate Check tool. Return to your dashboard, search for companies and select Duplicate Check to view matching CINs and similar company names.";
    }

    const words = q.split(/\s+/).filter(w => w.length > 2);

    const results = companies.filter(c => {
      const searchable = [
        c.name,
        c.old_name,
        c.company_number,
        c.state,
        c.status
      ].join(" ").toLowerCase();

      return words.some(word => searchable.includes(word));
    });

    if (results.length) {
      return `I found ${results.length} matching company records.\n\n${results.slice(0, 8).map(c =>
        `• ${c.name}\n  CIN: ${c.company_number || "Unavailable"}\n  State: ${c.state || "Unavailable"}\n  Status: ${c.status || "Unknown"}`
      ).join("\n\n")}`;
    }

    return "I couldn't find a matching answer in your current company database. Try asking about a company name, CIN, state, status or incorporation year.";
  }

  function sendMessage(value = question) {
    const text = value.trim();
    if (!text) return;

    const reply = answerQuestion(text);

    setMessages(previous => [
      ...previous,
      { role: "user", text },
      { role: "assistant", text: reply }
    ]);

    setQuestion("");
  }

  function generateArtwork() {
    if (!prompt.trim()) return;
    setGenerated(true);
  }

  const suggestions = [
    "How many companies are in the database?",
    "Show active companies",
    "Find companies in Maharashtra",
    "Show companies incorporated in 2023",
    "Find duplicate companies"
  ];

  return (
    <div className="ai-studio">
      <header className="ai-topbar">
        <button className="ai-back" onClick={onBack}>← Dashboard</button>
        <div className="ai-brand">
          <span className="ai-brand-icon">✦</span>
          <div>
            <strong>FileSure AI Studio</strong>
            <small>INTELLIGENCE & CREATIVITY</small>
          </div>
        </div>
        <span className="ai-online">● SYSTEM ONLINE</span>
      </header>

      <div className="ai-layout">
        <aside className="ai-sidebar">
          <div className="ai-sidebar-heading">AI WORKSPACE</div>

          <button
            className={activeTab === "chat" ? "ai-nav active" : "ai-nav"}
            onClick={() => setActiveTab("chat")}
          >
            <span>✦</span> AI Company Assistant
          </button>

          <button
            className={activeTab === "image" ? "ai-nav active" : "ai-nav"}
            onClick={() => setActiveTab("image")}
          >
            <span>▧</span> AI Image Studio
          </button>

          <div className="ai-sidebar-divider" />

          <div className="ai-mini-stat">
            <span>COMPANY RECORDS</span>
            <strong>{stats.total.toLocaleString("en-IN")}</strong>
          </div>

          <div className="ai-mini-stat">
            <span>ACTIVE COMPANIES</span>
            <strong>{stats.active.toLocaleString("en-IN")}</strong>
          </div>

          <div className="ai-mini-stat">
            <span>STATES COVERED</span>
            <strong>{stats.states}</strong>
          </div>

          <div className="ai-sidebar-note">
            <span>✧</span>
            <p>Powered by your local FileSure company database.</p>
            <small>No API key required.</small>
          </div>
        </aside>

        <main className="ai-main">
          {activeTab === "chat" && (
            <section className="ai-chat-page">
              <div className="ai-hero">
                <div className="ai-orb">✦</div>
                <span className="ai-kicker">YOUR INTELLIGENT COMPANY PARTNER</span>
                <h1>Meet your AI Assistant.</h1>
                <p>Explore company records, discover insights and understand your database using simple questions.</p>
              </div>

              <div className="ai-chat-box">
                <div className="ai-chat-heading">
                  <div className="ai-avatar">✦</div>
                  <div>
                    <strong>FileSure Assistant</strong>
                    <small>Online · Local database assistant</small>
                  </div>
                  <button
                    className="ai-clear"
                    onClick={() => setMessages([{
                      role: "assistant",
                      text: "Chat cleared! What would you like to explore?"
                    }])}
                  >
                    Clear chat
                  </button>
                </div>

                <div className="ai-messages">
                  {messages.map((message, index) => (
                    <div
                      className={`ai-message ${message.role}`}
                      key={index}
                    >
                      {message.role === "assistant" && <span className="message-avatar">✦</span>}
                      <div className="message-bubble">{message.text}</div>
                    </div>
                  ))}
                </div>

                <div className="ai-suggestions">
                  {suggestions.map(item => (
                    <button key={item} onClick={() => sendMessage(item)}>
                      {item}
                    </button>
                  ))}
                </div>

                <form
                  className="ai-input-area"
                  onSubmit={e => {
                    e.preventDefault();
                    sendMessage();
                  }}
                >
                  <input
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                    placeholder="Ask anything about your company database..."
                  />
                  <button type="submit">Send ↑</button>
                </form>
              </div>
            </section>
          )}

          {activeTab === "image" && (
            <section className="ai-image-page">
              <div className="ai-image-heading">
                <span className="ai-kicker">CREATIVE LABORATORY</span>
                <h1>Imagine. Create. Explore.</h1>
                <p>Create colourful digital artwork from your imagination.</p>
              </div>

              <div className="ai-image-card">
                <label htmlFor="art-prompt">Describe your artwork</label>
                <textarea
                  id="art-prompt"
                  value={prompt}
                  onChange={e => {
                    setPrompt(e.target.value);
                    setGenerated(false);
                  }}
                  placeholder="Example: A futuristic city floating among purple clouds..."
                />

                <label htmlFor="art-style">Choose an artwork style</label>
                <select
                  id="art-style"
                  value={artStyle}
                  onChange={e => {
                    setArtStyle(e.target.value);
                    setGenerated(false);
                  }}
                >
                  <option>Cosmic</option>
                  <option>Neon</option>
                  <option>Dream</option>
                  <option>Sunset</option>
                </select>

                <button
                  className="ai-generate-button"
                  onClick={generateArtwork}
                  disabled={!prompt.trim()}
                >
                  ✦ Create artwork
                </button>

                {generated && (
                  <div className={`artwork-preview ${artStyle.toLowerCase()}`}>
                    <div className="artwork-stars">✦　·　✧　·　✦</div>
                    <div className="artwork-circle" />
                    <div className="artwork-mountain mountain-one" />
                    <div className="artwork-mountain mountain-two" />
                    <div className="artwork-caption">{prompt}</div>
                    <small>FILESURE CREATIVE STUDIO · {artStyle.toUpperCase()}</small>
                    <button
                      className="artwork-download"
                      onClick={() => {
                        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#15143f"/><stop offset="1" stop-color="#b14bcb"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="850" cy="260" r="115" fill="#ffd6a5" opacity=".85"/><path d="M0 650 L360 330 L650 650 L900 390 L1200 680 V800 H0Z" fill="#27245d"/><path d="M0 720 L400 480 L720 720 L1000 500 L1200 680 V800 H0Z" fill="#171638"/><text x="600" y="745" font-size="30" text-anchor="middle" fill="white" font-family="Arial">${prompt.replace(/[<>&"]/g, "")}</text></svg>`;
                        const blob = new Blob([svg], { type: "image/svg+xml" });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = "FileSure-Artwork.svg";
                        link.click();
                        URL.revokeObjectURL(url);
                      }}
                    >
                      ↓ Download artwork
                    </button>
                  </div>
                )}

                <p className="ai-image-disclaimer">
                  This free demo creates downloadable decorative SVG artwork locally. It does not use a generative AI image model.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default AIAssistant;
