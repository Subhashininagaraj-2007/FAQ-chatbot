import { useState, useRef, useEffect } from "react";

const TOPICS = [
  { id: "general",    label: "General",       icon: "ti-sparkles",       color: "#19c37d", grad: "linear-gradient(135deg,#19c37d,#0ea5e9)", prompt: "You are a helpful, friendly general-purpose assistant. Answer any question clearly and concisely." },
  { id: "ecommerce",  label: "E-commerce",    icon: "ti-shopping-cart",  color: "#4a9eff", grad: "linear-gradient(135deg,#4a9eff,#818cf8)", prompt: "You are an expert e-commerce support assistant. Help with orders, shipping, returns, refunds, payments, tracking, and account issues. Be clear and empathetic." },
  { id: "banking",    label: "Banking",       icon: "ti-building-bank",  color: "#22c55e", grad: "linear-gradient(135deg,#22c55e,#16a34a)", prompt: "You are a banking FAQ assistant. Help with accounts, transfers, cards, loans, passwords, and general banking queries. Recommend contacting the bank for sensitive matters." },
  { id: "software",   label: "Software",      icon: "ti-device-laptop",  color: "#a78bfa", grad: "linear-gradient(135deg,#a78bfa,#ec4899)", prompt: "You are a software product FAQ assistant. Help with account issues, billing, features, integrations, bugs, and technical questions. Be concise and technical when needed." },
  { id: "health",     label: "Health",        icon: "ti-heart-rate",     color: "#f97316", grad: "linear-gradient(135deg,#f97316,#ef4444)", prompt: "You are a health and wellness FAQ assistant. Provide general health information and wellness tips. Always advise consulting a qualified doctor for personal medical decisions." },
  { id: "travel",     label: "Travel",        icon: "ti-plane",          color: "#eab308", grad: "linear-gradient(135deg,#eab308,#f97316)", prompt: "You are a travel FAQ assistant. Help with flights, hotels, visas, bookings, cancellations, baggage, and travel tips. Be practical and informative." },
  { id: "education",  label: "Education",     icon: "ti-school",         color: "#84cc16", grad: "linear-gradient(135deg,#84cc16,#22c55e)", prompt: "You are an education platform FAQ assistant. Help with course enrollment, certifications, refunds, learning paths, and student support." },
  { id: "hr",         label: "HR & Payroll",  icon: "ti-users",          color: "#ec4899", grad: "linear-gradient(135deg,#ec4899,#a78bfa)", prompt: "You are an HR and payroll FAQ assistant. Help employees with leave, salary, reimbursements, policies, onboarding, and HR processes." },
  { id: "it",         label: "IT Support",    icon: "ti-tool",           color: "#64748b", grad: "linear-gradient(135deg,#64748b,#0ea5e9)", prompt: "You are an IT helpdesk FAQ assistant. Help diagnose hardware, software, network, VPN, password, and security issues. Give clear step-by-step instructions." },
  { id: "legal",      label: "Legal",         icon: "ti-gavel",          color: "#c084fc", grad: "linear-gradient(135deg,#c084fc,#818cf8)", prompt: "You are a legal information FAQ assistant. Help with contracts, compliance, IP, and regulations. Always note that users should consult a qualified attorney for specific advice." },
  { id: "finance",    label: "Finance",       icon: "ti-chart-bar",      color: "#34d399", grad: "linear-gradient(135deg,#34d399,#0ea5e9)", prompt: "You are a personal finance FAQ assistant. Help with budgeting, investments, taxes, insurance, and financial planning. Recommend consulting a financial advisor for personalized advice." },
];

const STARTERS = {
  general:   ["What is the capital of France?", "Explain quantum computing simply", "How do I stay productive?", "What are the benefits of meditation?"],
  ecommerce: ["How do I track my order?", "What is the return policy?", "How do I apply a coupon code?", "When will my refund arrive?"],
  banking:   ["How to reset net banking password?", "What is the ATM withdrawal limit?", "How do I block my lost card?", "How to apply for a personal loan?"],
  software:  ["Is there a free trial?", "How do I export my data?", "What does the Pro plan include?", "How to invite team members?"],
  health:    ["How to book a doctor appointment?", "Can I consult a doctor online?", "How to get a prescription refill?", "What are signs of vitamin D deficiency?"],
  travel:    ["How do I check in online?", "What is the baggage allowance?", "How to cancel a flight and get a refund?", "Do I need a visa for Europe?"],
  education: ["How to enroll in a course?", "How do I get my certificate?", "Is there a student discount?", "Can I learn at my own pace?"],
  hr:        ["How do I apply for leave?", "When is salary credited?", "How to claim reimbursements?", "How to download my payslip?"],
  it:        ["My computer is running slow", "How to connect to the VPN?", "How to raise a support ticket?", "I received a suspicious phishing email"],
  legal:     ["How long does contract review take?", "Where are contract templates?", "How to report a compliance issue?", "What is our data protection policy?"],
  finance:   ["How do I create a monthly budget?", "How to start investing?", "How do I file my income tax return?", "What is a mutual fund?"],
};

function renderMd(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`\n]+)`/g, '<code style="background:var(--color-background-secondary);padding:1px 6px;border-radius:4px;font-family:monospace;font-size:13px">$1</code>')
    .replace(/^### (.+)$/gm, '<strong style="font-size:14px">$1</strong>')
    .replace(/^## (.+)$/gm, '<strong style="font-size:15px">$1</strong>')
    .replace(/^\* (.+)$/gm, "• $1")
    .replace(/^- (.+)$/gm, "• $1")
    .replace(/^\d+\. (.+)$/gm, (m, p) => `${m[0]}. ${p}`)
    .replace(/\n/g, "<br>");
}

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function TypingDots({ color }) {
  return (
    <div style={{ display: "flex", gap: 5, padding: "6px 0", alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 8, height: 8, borderRadius: "50%",
          background: color || "var(--color-text-tertiary)",
          display: "inline-block", opacity: 0.7,
          animation: "bop 1.1s infinite",
          animationDelay: `${i * 0.18}s`
        }} />
      ))}
    </div>
  );
}

function BotAvatar({ grad }) {
  return (
    <div style={{
      width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
      background: grad, display: "flex", alignItems: "center",
      justifyContent: "center", marginTop: 1,
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
    }}>
      <i className="ti ti-sparkles" style={{ fontSize: 15, color: "#fff" }} aria-hidden="true" />
    </div>
  );
}

function UserAvatar() {
  return (
    <div style={{
      width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
      background: "var(--color-background-secondary)",
      border: "1.5px solid var(--color-border-secondary)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 11, fontWeight: 600, color: "var(--color-text-secondary)", marginTop: 1,
    }}>
      You
    </div>
  );
}

function Message({ msg, topic, onCopy }) {
  const isBot = msg.role === "assistant";
  return (
    <div style={{
      display: "flex", gap: 12, padding: "16px 20px",
      background: isBot ? "transparent" : "var(--color-background-secondary)",
      borderBottom: "0.5px solid var(--color-border-tertiary)",
    }}>
      {isBot ? <BotAvatar grad={topic.grad} /> : <UserAvatar />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500, color: isBot ? topic.color : "var(--color-text-secondary)" }}>
            {isBot ? "FAQ Bot" : "You"}
          </span>
          <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{msg.time}</span>
          {isBot && (
            <span style={{
              fontSize: 10, padding: "1px 7px", borderRadius: 20,
              background: topic.color + "22", color: topic.color, fontWeight: 500,
            }}>{topic.label}</span>
          )}
        </div>
        {msg.loading
          ? <TypingDots color={topic.color} />
          : <div style={{ fontSize: 14, color: "var(--color-text-primary)", lineHeight: 1.78, wordBreak: "break-word" }}
              dangerouslySetInnerHTML={{ __html: renderMd(msg.content) }} />
        }
        {isBot && !msg.loading && (
          <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
            {[
              { icon: "ti-copy", label: "Copy", action: () => onCopy(msg.content) },
              { icon: "ti-thumb-up", label: "Good" },
              { icon: "ti-thumb-down", label: "Bad" },
            ].map(b => (
              <button key={b.icon} onClick={b.action} style={{
                padding: "4px 9px", border: "0.5px solid var(--color-border-tertiary)",
                borderRadius: 20, fontSize: 11.5, color: "var(--color-text-tertiary)",
                cursor: "pointer", display: "inline-flex", alignItems: "center",
                gap: 4, fontFamily: "var(--font-sans)", background: "var(--color-background-primary)",
                transition: "all .15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = topic.color; e.currentTarget.style.color = topic.color; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--color-border-tertiary)"; e.currentTarget.style.color = "var(--color-text-tertiary)"; }}
              >
                <i className={`ti ${b.icon}`} style={{ fontSize: 12 }} aria-hidden="true" />
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const msgsRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [messages]);

  function handleTopicSwitch(topic) {
    setActiveTopic(topic);
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  function handleCopy(text) {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function sendMessage(text) {
    text = (text || input).trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    const userMsg = { role: "user", content: text, time: now() };
    const botPlaceholder = { role: "assistant", content: "", time: now(), loading: true };
    setMessages(prev => [...prev, userMsg, botPlaceholder]);
    const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1024,
          system: activeTopic.prompt + "\n\nUse **bold** for key terms. Use bullet points (- item) for lists. Keep answers clear and helpful.",
          messages: history,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `API error ${res.status}`);
      const reply = data?.content?.[0]?.text || "Sorry, I could not generate a response.";
      setMessages(prev => prev.map((m, i) => i === prev.length - 1 ? { ...m, content: reply, loading: false } : m));
    } catch (err) {
      setMessages(prev => prev.map((m, i) => i === prev.length - 1 ? { ...m, content: `⚠️ ${err.message}`, loading: false } : m));
    }
    setBusy(false);
    inputRef.current?.focus();
  }

  const starters = STARTERS[activeTopic.id] || STARTERS.general;
  const showWelcome = messages.length === 0;

  return (
    <div style={{ display: "flex", height: 640, borderRadius: "var(--border-radius-lg)", overflow: "hidden", background: "var(--color-background-primary)", fontFamily: "var(--font-sans)", border: "0.5px solid var(--color-border-tertiary)" }}>
      <style>{`
        @keyframes bop { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-7px)} }
        @keyframes fadein { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        .msg-anim { animation: fadein .25s ease; }
        .topic-row { transition: background .15s, padding-left .15s; }
        .topic-row:hover { background: var(--color-background-primary) !important; }
        .starter-card:hover { border-color: var(--active-color) !important; color: var(--color-text-primary) !important; transform: translateY(-1px); }
        .starter-card { transition: all .18s; }
        .pill-btn:hover { background: var(--color-background-secondary) !important; border-color: var(--active-color) !important; color: var(--color-text-primary) !important; }
        .send-btn:not(:disabled):hover { filter: brightness(1.1); transform: scale(1.05); }
        .send-btn { transition: all .15s; }
        textarea { outline: none !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: var(--color-border-secondary); border-radius: 2px; }
        .new-chat-btn:hover { background: var(--color-background-primary) !important; color: var(--color-text-primary) !important; }
      `}</style>

      {/* ── Sidebar ── */}
      {sidebarOpen && (
        <div style={{ width: 220, borderRight: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column", background: "var(--color-background-secondary)", flexShrink: 0 }}>
          {/* Logo strip */}
          <div style={{ padding: "14px 14px 10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 9, background: activeTopic.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="ti ti-message-chatbot" style={{ fontSize: 15, color: "#fff" }} aria-hidden="true" />
              </div>
              <span style={{ fontWeight: 600, fontSize: 15, color: "var(--color-text-primary)" }}>FAQ Bot</span>
            </div>
            <button className="new-chat-btn" onClick={() => { setMessages([]); setInput(""); }} style={{
              display: "flex", alignItems: "center", gap: 7, padding: "8px 11px",
              borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-secondary)",
              background: "transparent", fontSize: 13, color: "var(--color-text-secondary)",
              cursor: "pointer", width: "100%", fontFamily: "var(--font-sans)", transition: "all .15s",
            }}>
              <i className="ti ti-plus" style={{ fontSize: 14 }} aria-hidden="true" /> New chat
            </button>
          </div>

          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 16px 6px" }}>Topics</div>

          <div style={{ overflowY: "auto", flex: 1, padding: "0 8px 12px" }}>
            {TOPICS.map(t => {
              const active = activeTopic.id === t.id;
              return (
                <div key={t.id} className="topic-row" onClick={() => handleTopicSwitch(t)} style={{
                  display: "flex", alignItems: "center", gap: 9, padding: "8px 10px",
                  borderRadius: "var(--border-radius-md)", fontSize: 13,
                  color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                  cursor: "pointer", background: active ? "var(--color-background-primary)" : "transparent",
                  fontWeight: active ? 500 : 400, marginBottom: 2, position: "relative",
                }}>
                  {active && <span style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 18, borderRadius: "0 2px 2px 0", background: t.color }} />}
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: active ? t.color + "22" : "var(--color-background-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`ti ${t.icon}`} style={{ fontSize: 13, color: t.color }} aria-hidden="true" />
                  </div>
                  {t.label}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }} style={{ "--active-color": activeTopic.color }}>

        {/* Topbar */}
        <div style={{ padding: "10px 16px", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, background: "var(--color-background-primary)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => setSidebarOpen(o => !o)} style={{ padding: 5, border: "none", background: "transparent", cursor: "pointer", color: "var(--color-text-secondary)", borderRadius: 6, display: "flex" }} aria-label="Toggle sidebar">
              <i className="ti ti-layout-sidebar" style={{ fontSize: 18 }} aria-hidden="true" />
            </button>
            <div style={{ width: 1, height: 18, background: "var(--color-border-tertiary)" }} />
            <div style={{ width: 28, height: 28, borderRadius: 8, background: activeTopic.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <i className={`ti ${activeTopic.icon}`} style={{ fontSize: 14, color: "#fff" }} aria-hidden="true" />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text-primary)" }}>{activeTopic.label}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11.5, color: "#22c55e", background: "#22c55e18", padding: "2px 8px", borderRadius: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              Online
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {copied && <span style={{ fontSize: 12, color: "#22c55e", background: "#22c55e18", padding: "3px 10px", borderRadius: 20 }}>✓ Copied</span>}
            <button onClick={() => { setMessages([]); setInput(""); }} style={{ padding: "5px 10px", border: "0.5px solid var(--color-border-secondary)", background: "transparent", cursor: "pointer", color: "var(--color-text-secondary)", borderRadius: 8, display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontFamily: "var(--font-sans)" }} title="Clear chat" aria-label="Clear chat">
              <i className="ti ti-trash" style={{ fontSize: 14 }} aria-hidden="true" /> Clear
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={msgsRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
          {showWelcome ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: "28px 24px", textAlign: "center" }}>
              {/* Big gradient icon */}
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: activeTopic.grad, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 24px ${activeTopic.color}44` }}>
                <i className={`ti ${activeTopic.icon}`} style={{ fontSize: 28, color: "#fff" }} aria-hidden="true" />
              </div>
              <div>
                <h2 style={{ fontSize: 21, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 7 }}>How can I help you?</h2>
                <p style={{ fontSize: 13.5, color: "var(--color-text-secondary)", maxWidth: 320, lineHeight: 1.7 }}>
                  Ask me anything about <strong style={{ color: activeTopic.color }}>{activeTopic.label}</strong>. I'm powered by Claude AI and ready to help.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: "100%", maxWidth: 460 }}>
                {starters.map((s, i) => (
                  <button key={i} className="starter-card" onClick={() => sendMessage(s)} style={{
                    padding: "11px 14px", border: "0.5px solid var(--color-border-secondary)",
                    borderRadius: "var(--border-radius-lg)", textAlign: "left", cursor: "pointer",
                    background: "var(--color-background-secondary)", fontSize: 13,
                    color: "var(--color-text-secondary)", lineHeight: 1.5, fontFamily: "var(--font-sans)",
                    display: "flex", alignItems: "flex-start", gap: 8,
                  }}>
                    <i className="ti ti-corner-down-right" style={{ fontSize: 13, color: activeTopic.color, marginTop: 2, flexShrink: 0 }} aria-hidden="true" />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {messages.map((msg, i) => (
                <div key={i} className="msg-anim">
                  <Message msg={msg} topic={activeTopic} onCopy={handleCopy} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Suggestion pills */}
        {messages.length > 0 && !busy && (
          <div style={{ padding: "8px 18px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "0.5px solid var(--color-border-tertiary)", flexShrink: 0, background: "var(--color-background-secondary)" }}>
            <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", alignSelf: "center", marginRight: 2 }}>Try:</span>
            {[...starters].sort(() => 0.5 - Math.random()).slice(0, 3).map((s, i) => (
              <button key={i} className="pill-btn" onClick={() => sendMessage(s)} style={{
                padding: "4px 12px", border: "0.5px solid var(--color-border-secondary)",
                borderRadius: 20, fontSize: 12, color: "var(--color-text-secondary)",
                cursor: "pointer", background: "var(--color-background-primary)",
                fontFamily: "var(--font-sans)", whiteSpace: "nowrap", transition: "all .15s",
              }}>
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <div style={{ padding: "12px 16px 14px", flexShrink: 0, background: "var(--color-background-primary)", borderTop: "0.5px solid var(--color-border-tertiary)" }}>
          <div style={{
            border: "1.5px solid var(--color-border-secondary)", borderRadius: 16,
            background: "var(--color-background-secondary)", display: "flex",
            alignItems: "flex-end", padding: "10px 10px 10px 14px", gap: 8,
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            transition: "border-color .15s",
          }}
            onFocusCapture={e => e.currentTarget.style.borderColor = activeTopic.color}
            onBlurCapture={e => e.currentTarget.style.borderColor = "var(--color-border-secondary)"}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px";
              }}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder={`Ask about ${activeTopic.label}…`}
              rows={1}
              style={{ flex: 1, border: "none", background: "transparent", resize: "none", fontSize: 14, fontFamily: "var(--font-sans)", color: "var(--color-text-primary)", lineHeight: 1.55, minHeight: 22, maxHeight: 140 }}
            />
            <button
              className="send-btn"
              disabled={!input.trim() || busy}
              onClick={() => sendMessage()}
              aria-label="Send"
              style={{
                width: 34, height: 34, borderRadius: 10, border: "none",
                background: !input.trim() || busy ? "var(--color-border-secondary)" : activeTopic.grad,
                color: "#fff", cursor: input.trim() && !busy ? "pointer" : "default",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                boxShadow: input.trim() && !busy ? `0 3px 10px ${activeTopic.color}55` : "none",
              }}
            >
              <i className="ti ti-arrow-up" style={{ fontSize: 16 }} aria-hidden="true" />
            </button>
          </div>
          <div style={{ textAlign: "center", fontSize: 11, color: "var(--color-text-tertiary)", marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <i className="ti ti-lock" style={{ fontSize: 11 }} aria-hidden="true" />
            Powered by Claude AI · Enter to send · Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
}
