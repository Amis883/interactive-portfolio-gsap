"use client";

const skillGroups = [
  { label: "AI", items: "LLM APIs (Anthropic Claude), agentic workflows, AI orchestration, RAG, AI evaluation" },
  { label: "Frontend & Backend", items: "TypeScript, JavaScript, Python, React, Next.js, Vue, Node.js" },
  { label: "Data & Cloud", items: "SQL, NoSQL, MongoDB, AWS, CI/CD, unit and end-to-end testing" },
];

const links = [
  { label: "LinkedIn", href: "https://linkedin.com/in/hoda-kakhki" },
  { label: "GitHub", href: "https://github.com/Amis883" },
  { label: "Email", href: "mailto:hodakakhki51@gmail.com" },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "#0a0a0a",
        color: "#fff",
        padding: "96px 24px",
        borderTop: "1px solid #1f1f1f",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <p
          style={{
            color: "#9ca3af",
            fontSize: 13,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          About me
        </p>
        <h2 style={{ fontSize: 40, fontWeight: 700, margin: "12px 0 8px" }}>
          Hoda Kakhki
        </h2>
        <p style={{ color: "#d1d5db", fontSize: 18, margin: 0 }}>
          AI Engineer · AI orchestration and agentic workflows · TypeScript, Python
        </p>
        <p style={{ color: "#9ca3af", margin: "6px 0 0" }}>Bavaria, Germany</p>

        <p style={{ color: "#d1d5db", lineHeight: 1.7, marginTop: 28, maxWidth: 760 }}>
          I am a software engineer with more than six years of building production web
          applications, and four years of application support before that. I build AI
          orchestration and agentic workflows on LLM APIs, evaluate the output of each step,
          and integrate them into full-stack TypeScript applications. I hold a B.Sc. in
          Software Engineering and an M.Sc. in Artificial Intelligence, and I am currently
          studying for an M.Sc. in Computer Science at the University of Passau.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
            marginTop: 32,
          }}
        >
          {skillGroups.map((g) => (
            <div
              key={g.label}
              style={{
                border: "1px solid #262626",
                borderRadius: 12,
                padding: 18,
                background: "#111",
              }}
            >
              <p style={{ color: "#fff", fontWeight: 600, margin: "0 0 8px" }}>{g.label}</p>
              <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                {g.items}
              </p>
            </div>
          ))}
        </div>

        <p style={{ color: "#9ca3af", fontSize: 14, marginTop: 28 }}>
          Languages: English (C1) · German (A2, actively learning)
        </p>

        <div style={{ display: "flex", gap: 20, marginTop: 20, flexWrap: "wrap" }}>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 4 }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
