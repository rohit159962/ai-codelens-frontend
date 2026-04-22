import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "CodeLens — AI Code Reviewer" };

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050508] text-white overflow-hidden font-mono relative">
      {/* Scanline overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)",
        }}
      />

      {/* Grid bg */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glows */}
      <div
        className="pointer-events-none fixed top-0 left-0 w-[700px] h-[700px] z-0"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(0,255,136,0.1) 0%, transparent 65%)",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 w-[500px] h-[500px] z-0"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, rgba(0,200,255,0.07) 0%, transparent 65%)",
        }}
      />

      {/* ── NAV ── */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-[#0f2a1a]">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#00ff88,#00c8ff)" }}
          >
            <span className="text-black text-xs font-black">CL</span>
          </div>
          <span className="text-[#00ff88] font-black tracking-[0.25em] text-sm">
            CODE<span className="text-white">LENS</span>
          </span>
          <span className="hidden md:block text-[#4ade80] text-sm tracking-widest">
            / AI_REVIEWER
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="px-5 py-2 text-base tracking-[0.15em] text-[#00ff88] border border-[#0f3a20] hover:border-[#00ff88] hover:bg-[#001a0d] transition-all duration-200 uppercase"
          >
            LOGIN
          </Link>
          <Link
            href="/register"
            className="px-5 py-2 text-base tracking-[0.15em] text-black font-bold uppercase hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(90deg,#00ff88,#00c8ff)" }}
          >
            GET STARTED →
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative z-10 px-8 pt-20 pb-12 max-w-7xl mx-auto">
        {/* Live badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#0f3a20] text-sm tracking-[0.25em] text-[#00ff88] mb-10 uppercase"
          style={{ background: "rgba(0,255,136,0.04)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
          POWERED BY GROQ AI &nbsp;·&nbsp; NOW LIVE
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — headline */}
          <div>
            <h1 className="text-[clamp(3.5rem,7vw,6.5rem)] font-black leading-[0.88] tracking-[-0.03em] mb-8 uppercase">
              <span className="block text-white">STOP</span>
              <span
                className="block"
                style={{
                  WebkitTextStroke: "2px #00ff88",
                  color: "transparent",
                }}
              >
                SHIPPING
              </span>
              <span className="block text-white">BAD&nbsp;CODE.</span>
            </h1>
            <p className="text-[#bbf7d0] text-sm leading-7 max-w-md mb-10 tracking-wide">
              Paste your code. Get an instant AI review — bugs, security holes,
              performance issues, and a full refactor. Generate unit tests. Chat
              with your code.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="px-7 py-3.5 text-base font-black tracking-[0.2em] uppercase text-black hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(90deg,#00ff88,#00c8ff)" }}
              >
                ▶ START FOR FREE
              </Link>
              <Link
                href="/demo"
                className="px-7 py-3.5 text-base tracking-[0.2em] uppercase text-[#00ff88] border border-[#0f3a20] hover:border-[#00ff88] hover:bg-[#001a0d] transition-all duration-200"
              >
                LIVE DEMO →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-12 pt-8 border-t border-[#0a1a10]">
              {[
                ["&lt;3s", "Review speed"],
                ["6", "Issue types"],
                ["10+", "Languages"],
                ["100%", "Private"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div
                    className="text-xl font-black text-[#00ff88]"
                    dangerouslySetInnerHTML={{ __html: v }}
                  />
                  <div className="text-xs tracking-[0.2em] text-[#4ade80] uppercase mt-0.5">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — terminal */}
          <div
            className="border border-[#0f3a20] rounded-sm overflow-hidden"
            style={{
              background: "#02050a",
              boxShadow:
                "0 0 80px rgba(0,255,136,0.07), inset 0 0 40px rgba(0,0,0,0.5)",
            }}
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#0a1a10]">
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <div
                    key={c}
                    className="w-3 h-3 rounded-full"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <span className="text-xs tracking-[0.25em] text-[#4ade80]">
                CODELENS — review.js
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
                <span className="text-xs text-[#00ff88] tracking-widest">
                  LIVE
                </span>
              </div>
            </div>

            {/* Code + review side by side */}
            <div className="grid grid-cols-2 divide-x divide-[#0a1a10] text-base leading-6">
              <div className="p-5">
                <div className="text-xs tracking-[0.2em] text-[#4ade80] mb-3 uppercase">
                  INPUT
                </div>
                <div className="space-y-0 font-mono">
                  {[
                    {
                      ln: "01",
                      code: "async function getUser(id) {",
                      c: "#2a5a3a",
                    },
                    {
                      ln: "02",
                      code: "  const res = fetch('/api/'+id)",
                      c: "#ff5f57",
                    },
                    {
                      ln: "03",
                      code: "  const user = JSON.parse(res)",
                      c: "#ff5f57",
                    },
                    { ln: "04", code: "", c: "" },
                    {
                      ln: "05",
                      code: "  if (user.role = 'admin') {",
                      c: "#ff5f57",
                    },
                    { ln: "06", code: "    return user", c: "#2a5a3a" },
                    { ln: "07", code: "  }", c: "#2a5a3a" },
                    { ln: "08", code: "", c: "" },
                    {
                      ln: "09",
                      code: "  console.log(user.pass)",
                      c: "#ff9f43",
                    },
                    { ln: "10", code: "  return null", c: "#2a5a3a" },
                    { ln: "11", code: "}", c: "#2a5a3a" },
                  ].map(({ ln, code, c }) => (
                    <div key={ln} className="flex gap-3">
                      <span className="text-[#1a2a1a] select-none w-5 text-right shrink-0">
                        {ln}
                      </span>
                      <span style={{ color: c || "transparent" }}>
                        {code || " "}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs tracking-[0.2em] text-[#00ff88] mb-3 uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                  SCORE: 28/100
                </div>
                <div className="space-y-2">
                  {[
                    {
                      sev: "CRIT",
                      col: "#ff5f57",
                      bg: "rgba(255,95,87,0.08)",
                      icon: "🐛",
                      text: "Missing await on fetch()",
                    },
                    {
                      sev: "CRIT",
                      col: "#ff5f57",
                      bg: "rgba(255,95,87,0.08)",
                      icon: "🐛",
                      text: "JSON.parse() on a Promise",
                    },
                    {
                      sev: "CRIT",
                      col: "#ff5f57",
                      bg: "rgba(255,95,87,0.08)",
                      icon: "🔒",
                      text: "= instead of === on line 5",
                    },
                    {
                      sev: "WARN",
                      col: "#ff9f43",
                      bg: "rgba(255,159,67,0.08)",
                      icon: "🔒",
                      text: "Logging password to console",
                    },
                    {
                      sev: "INFO",
                      col: "#00c8ff",
                      bg: "rgba(0,200,255,0.08)",
                      icon: "✨",
                      text: "Use async/await consistently",
                    },
                  ].map((issue) => (
                    <div
                      key={issue.text}
                      className="flex gap-2 p-2 rounded-sm"
                      style={{ background: issue.bg }}
                    >
                      <span>{issue.icon}</span>
                      <div>
                        <span
                          className="text-[8px] font-black tracking-widest mr-1.5"
                          style={{ color: issue.col }}
                        >
                          {issue.sev}
                        </span>
                        <span className="text-sm text-[#3a5a4a]">
                          {issue.text}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[#0a1a10]">
                  <div className="text-xs tracking-[0.2em] text-[#4ade80] mb-2 uppercase">
                    UNIT TESTS GENERATED
                  </div>
                  <div className="text-sm text-[#4ade80] font-mono">
                    it('throws if id missing', ...)
                  </div>
                  <div className="text-sm text-[#4ade80] font-mono">
                    it('returns admin user', ...)
                  </div>
                  <div className="text-sm text-[#4ade80] font-mono">
                    it('rejects invalid role', ...)
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              className="flex items-center justify-between px-4 py-2 border-t border-[#0a1a10]"
              style={{ background: "rgba(0,255,136,0.02)" }}
            >
              <span className="text-xs tracking-widest text-[#4ade80]">
                4 ISSUES FOUND &nbsp;·&nbsp; 3 TESTS WRITTEN
              </span>
              <span className="text-xs tracking-widest text-[#00ff88]">
                REVIEW COMPLETE ✓
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="relative z-10 px-8 py-24 max-w-7xl mx-auto">
        <div className="text-sm tracking-[0.3em] text-[#4ade80] uppercase mb-2">
          // FEATURES
        </div>
        <h2 className="text-5xl font-black uppercase mb-16">
          One tool.
          <br />
          <span
            style={{ WebkitTextStroke: "2px #00ff88", color: "transparent" }}
          >
            Zero excuses.
          </span>
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ background: "#0a1a10" }}
        >
          {[
            {
              icon: "🔍",
              title: "AI Code Review",
              desc: "Bugs, security, performance, style — all caught in a single AI pass with severity ratings and exact line numbers.",
            },
            {
              icon: "🧪",
              title: "Unit Test Gen",
              desc: "Auto-write Jest, pytest, JUnit tests — happy paths, edge cases, error handling — for any codebase.",
            },
            {
              icon: "💬",
              title: "Code Chat",
              desc: "Ask follow-up questions about any issue. Drill into specifics. Get targeted refactoring advice in real time.",
            },
            {
              icon: "📊",
              title: "Review History",
              desc: "Every review saved to your dashboard. Track quality score trends. See how your code improves over time.",
            },
            {
              icon: "🔗",
              title: "Shareable Reviews",
              desc: "One click generates a public link to share any review with your team, PR, or portfolio.",
            },
            {
              icon: "🌐",
              title: "10+ Languages",
              desc: "JavaScript, TypeScript, Python, Go, Rust, Java, C++, Ruby, PHP, Swift — and more added regularly.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="group p-8 bg-[#050508] hover:bg-[#030d06] transition-colors duration-200 cursor-default"
            >
              <div className="text-3xl mb-5">{f.icon}</div>
              <div className="text-xs font-black tracking-[0.15em] text-white uppercase mb-3">
                {f.title}
              </div>
              <div className="text-base text-[#2a4a3a] leading-6">{f.desc}</div>
              <div className="mt-5 text-sm text-[#00ff88] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                LEARN MORE →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="relative z-10 px-8 py-16 max-w-7xl mx-auto border-t border-[#0a1a10]">
        <div className="text-sm tracking-[0.3em] text-[#4ade80] uppercase mb-2">
          // WORKFLOW
        </div>
        <h2 className="text-4xl font-black uppercase mb-14">
          Three steps.
          <br />
          <span
            style={{ WebkitTextStroke: "1px #00ff88", color: "transparent" }}
          >
            Instant results.
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              n: "01",
              title: "Paste Your Code",
              desc: "Drop in any snippet — function, class, module. Choose your language from 10+ supported options.",
            },
            {
              n: "02",
              title: "AI Reviews Instantly",
              desc: "Claude analyzes for bugs, security issues, performance, and style. Full JSON report in under 3 seconds.",
            },
            {
              n: "03",
              title: "Fix, Test & Ship",
              desc: "Apply the fixes, grab your AI-generated unit tests, and ship with confidence. Save to history or share.",
            },
          ].map((step) => (
            <div key={step.n} className="relative">
              <div
                className="text-[5rem] font-black leading-none mb-4"
                style={{
                  WebkitTextStroke: "1px #0f3a20",
                  color: "transparent",
                }}
              >
                {step.n}
              </div>
              <div className="text-sm font-black tracking-[0.1em] uppercase text-white mb-2">
                {step.title}
              </div>
              <div className="text-base text-[#2a4a3a] leading-6">
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative z-10 px-8 py-24 max-w-7xl mx-auto">
        <div className="border border-[#0f3a20] p-16 text-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(0,255,136,0.07) 0%, transparent 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <div className="text-xs tracking-[0.35em] text-[#4ade80] uppercase mb-6">
              // START TODAY — FREE
            </div>
            <h2 className="text-6xl font-black uppercase mb-4">
              Write better
              <br />
              <span
                style={{
                  WebkitTextStroke: "2px #00ff88",
                  color: "transparent",
                }}
              >
                code today.
              </span>
            </h2>
            <p className="text-[#2a4a3a] text-xs tracking-widest mb-10 uppercase">
              No credit card · No setup · Just paste and review
            </p>
            <Link
              href="/register"
              className="inline-block px-12 py-4 text-sm font-black tracking-[0.2em] uppercase text-black hover:opacity-90 transition-opacity"
              style={{ background: "linear-gradient(90deg,#00ff88,#00c8ff)" }}
            >
              CREATE FREE ACCOUNT →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 px-8 py-6 border-t border-[#0a1a10] max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 rounded flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#00ff88,#00c8ff)" }}
          >
            <span className="text-black text-[8px] font-black">CL</span>
          </div>
          <span className="text-sm tracking-[0.2em] text-[#4ade80] uppercase">
            © 2025 CodeLens · All rights reserved
          </span>
        </div>
        <div className="flex gap-6">
          {["GitHub", "Twitter", "Privacy", "Terms"].map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm tracking-[0.15em] text-[#4ade80] hover:text-[#00ff88] transition-colors uppercase"
            >
              {l}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
