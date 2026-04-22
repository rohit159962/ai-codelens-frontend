"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import api from "@/lib/api";
import toast from "react-hot-toast";
import Link from "next/link";
import {
  Bug,
  Shield,
  Zap,
  Sparkles,
  RefreshCw,
  MessageSquare,
  FlaskConical,
  Share2,
  Clipboard,
  Search,
  BarChart3,
} from "lucide-react";

const LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "Go",
  "Rust",
  "C++",
  "PHP",
  "Ruby",
  "Swift",
];

const SAMPLE = `function fetchUser(userId) {
  const data = fetch('/api/users/' + userId)
  const user = JSON.parse(data)
  
  if (user.role = 'admin') {
    return user
  }
  
  console.log('password:', user.password)
  return null
}`;

const SEV_COLOR: Record<string, string> = {
  critical: "#ff5f57",
  warning: "#ff9f43",
  info: "#00c8ff",
};
type Category = "bugs" | "security" | "performance" | "style" | "refactor";

const CAT_ICON: Record<Category, JSX.Element> = {
  bugs: <Bug size={16} className="text-[#ff5f57]" />,
  security: <Shield size={16} className="text-[#00c8ff]" />,
  performance: <Zap size={16} className="text-[#ff9f43]" />,
  style: <Sparkles size={16} className="text-[#00ff88]" />,
  refactor: <RefreshCw size={16} className="text-[#a78bfa]" />,
};
type Issue = {
  category: string;
  severity: string;
  title: string;
  description: string;
  line: string;
  fix: string;
};
type Review = {
  _id: string;
  language: string;
  score: number;
  summary: string;
  issues: Issue[];
  positives: string[];
  refactored: string;
  unitTests?: string;
  chatHistory?: { role: string; content: string }[];
  isPublic: boolean;
  shareId: string;
  code: string;
  createdAt: string;
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [code, setCode] = useState(SAMPLE);
  const [lang, setLang] = useState("JavaScript");
  const [loading, setLoading] = useState(false);
  const [dots, setDots] = useState("");
  const [review, setReview] = useState<Review | null>(null);
  const [history, setHistory] = useState<Review[]>([]);
  const [activeTab, setActiveTab] = useState<
    "reviewer" | "history" | "tests" | "chat"
  >("reviewer");
  const [catFilter, setCatFilter] = useState("all");
  const [testLoading, setTestLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user]);
  useEffect(() => {
    loadHistory();
  }, []);
  useEffect(() => {
    if (!loading) return;
    const iv = setInterval(
      () => setDots((d) => (d.length >= 3 ? "" : d + ".")),
      400,
    );
    return () => clearInterval(iv);
  }, [loading]);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [review?.chatHistory]);

  const loadHistory = async () => {
    try {
      const { data } = await api.get("/reviews");
      setHistory(data);
    } catch {}
  };

  const runReview = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post("/ai/review", { code, language: lang });
      setReview(data);
      setActiveTab("reviewer");
      loadHistory();
      toast.success("Review complete.");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Review failed");
    } finally {
      setLoading(false);
    }
  };

  const genTests = async () => {
    if (!review) return;
    setTestLoading(true);
    try {
      const { data } = await api.post(`/ai/tests/${review._id}`);
      setReview((r) => (r ? { ...r, unitTests: data.unitTests } : r));
      setActiveTab("tests");
      toast.success("Tests generated.");
    } catch {
      toast.error("Test generation failed");
    } finally {
      setTestLoading(false);
    }
  };

  const sendChat = async () => {
    if (!chatInput.trim() || !review) return;
    setChatLoading(true);
    try {
      const { data } = await api.post(`/ai/chat/${review._id}`, {
        message: chatInput,
      });
      setReview((r) => (r ? { ...r, chatHistory: data.chatHistory } : r));
      setChatInput("");
    } catch {
      toast.error("Chat failed");
    } finally {
      setChatLoading(false);
    }
  };

  const toggleShare = async () => {
    if (!review) return;
    try {
      const { data } = await api.patch(`/reviews/${review._id}/share`);
      setReview((r) =>
        r ? { ...r, isPublic: data.isPublic, shareId: data.shareId } : r,
      );
      if (data.isPublic) {
        navigator.clipboard?.writeText(
          `${window.location.origin}/share/${data.shareId}`,
        );
        toast.success("Link copied to clipboard!");
      } else {
        toast.success("Sharing disabled.");
      }
    } catch {
      toast.error("Share failed");
    }
  };

  const deleteReview = async (id: string) => {
    try {
      await api.delete(`/reviews/${id}`);
      if (review?._id === id) setReview(null);
      loadHistory();
      toast.success("Deleted.");
    } catch {
      toast.error("Delete failed");
    }
  };

  const scoreColor = (s: number) =>
    s >= 80 ? "#00ff88" : s >= 50 ? "#ff9f43" : "#ff5f57";
  const filtered =
    review?.issues?.filter(
      (i) => catFilter === "all" || i.category === catFilter,
    ) || [];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#050508] font-mono text-white flex flex-col">
      {/* Scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.06) 2px,rgba(0,0,0,0.06) 4px)",
        }}
      />
      {/* Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,136,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.03) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none fixed top-0 left-0 w-[500px] h-[500px] z-0"
        style={{
          background:
            "radial-gradient(circle at 0% 0%,rgba(0,255,136,0.07) 0%,transparent 65%)",
        }}
      />

      {/* ── TOP NAV ── */}
      <nav
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-[#0f2a1a] shrink-0"
        style={{ background: "rgba(5,5,8,0.9)", backdropFilter: "blur(10px)" }}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#00ff88,#00c8ff)" }}
            >
              <span className="text-black text-xs font-black">CL</span>
            </div>
            <span className="text-[#00ff88] font-black tracking-[0.2em] text-xs">
              CODE<span className="text-white">LENS</span>
            </span>
          </Link>
          {/* Tab nav */}
          <div className="flex items-center border border-[#0f2a1a] divide-x divide-[#0f2a1a] overflow-x-auto scrollbar-hide max-w-full">
            {(
              [
                { id: "reviewer", label: "REVIEWER" },
                { id: "history", label: `HISTORY (${history.length})` },
                { id: "tests", label: "UNIT TESTS" },
                { id: "chat", label: "AI CHAT" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase whitespace-nowrap transition-colors ${activeTab === t.id ? "text-[#00ff88] bg-[#001a0d]" : "text-[#4ade80] hover:text-[#00ff88]"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm md:text-base text-[#4ade80] tracking-widest uppercase hidden md:block">
            {user.name}
          </span>
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="px-4 py-1.5 text-sm md:text-base tracking-[0.2em] uppercase text-[#4ade80] border border-[#0f2a1a] hover:border-[#ff5f57] hover:text-[#ff5f57] transition-colors"
          >
            LOGOUT
          </button>
        </div>
      </nav>

      {/* ── MAIN ── */}
      <div className="relative z-10 flex-1 flex flex-col px-4 sm:px-6 py-5 sm:py-6 max-w-7xl mx-auto w-full gap-5 sm:gap-6">
        {/* ── REVIEWER TAB ── */}
        {activeTab === "reviewer" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Editor */}
            <div
              className="border border-[#0f3a20] flex flex-col"
              style={{ background: "#02050a" }}
            >
              {/* Toolbar */}
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b border-[#0a1a10]"
                style={{ background: "rgba(0,255,136,0.02)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                      <div
                        key={c}
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                  <span className="text-xs tracking-[0.2em] text-[#4ade80] uppercase">
                    editor — {lang.toLowerCase()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="bg-[#050508] border border-[#0f2a1a] text-[#00ff88] text-xs px-2 py-1 outline-none tracking-widest cursor-pointer"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => setCode("")}
                    className="text-xs tracking-widest text-[#4ade80] border border-[#0f2a1a] px-2 py-1 hover:text-[#ff5f57] hover:border-[#ff5f57] transition-colors uppercase"
                  >
                    CLEAR
                  </button>
                  <button
                    onClick={() => setCode(SAMPLE)}
                    className="text-xs tracking-widest text-[#4ade80] border border-[#0f2a1a] px-2 py-1 hover:text-[#00ff88] hover:border-[#00ff88] transition-colors uppercase"
                  >
                    SAMPLE
                  </button>
                </div>
              </div>

              {/* Line nums + textarea */}
              <div
                className="flex flex-1 overflow-hidden"
                style={{ minHeight: 300 }}
              >
                <div
                  className="py-4 px-2 text-right text-base text-[#1a2a1a] leading-[1.7] select-none border-r border-[#0a1a10] min-w-[40px]"
                  style={{ background: "#010306" }}
                >
                  {code.split("\n").map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                className="flex-1 bg-transparent text-[#d1fae5] text-sm sm:text-base md:text-lg leading-6 sm:leading-7 p-2"
                  style={{
                    fontFamily: "'Courier New',monospace",
                    caretColor: "#00ff88",
                  }}
                  placeholder="// paste your code here..."
                />
              </div>

              {/* Run button */}
              <div
                className="px-4 py-3 border-t border-[#0a1a10] flex justify-between items-center"
                style={{ background: "rgba(0,255,136,0.02)" }}
              >
                <span className="text-xs text-[#4ade80] tracking-widest">
                  {code.split("\n").length} LINES
                </span>
                <button
                  onClick={runReview}
                  disabled={loading}
                  className="px-6 py-2.5 text-sm font-black tracking-[0.2em] uppercase text-black disabled:opacity-60 hover:opacity-90 transition-opacity"
                  style={{
                    background: "linear-gradient(90deg,#00ff88,#00c8ff)",
                  }}
                >
                  {loading ? `ANALYZING${dots}` : "▶ RUN REVIEW"}
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-4">
              {!review ? (
                <div
                  className="border border-[#0f2a1a] flex-1 flex items-center justify-center"
                  style={{ background: "#02050a", minHeight: 300 }}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-4 opacity-20">
                      <Search size={40} className="opacity-20 text-[#00ff88]" />
                    </div>
                    <div className="text-sm tracking-[0.25em] text-[#4ade80] uppercase">
                      Paste code → Run review
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Score + summary */}
                  <div
                    className="grid grid-cols-3 gap-px border border-[#0f3a20]"
                    style={{ background: "#0a1a10" }}
                  >
                    <div
                      className="flex flex-col items-center justify-center p-6"
                      style={{ background: "#02050a" }}
                    >
                      <div className="text-xs tracking-[0.2em] text-[#4ade80] uppercase mb-2">
                        SCORE
                      </div>
                      <div
                        className="text-5xl font-black"
                        style={{
                          color: scoreColor(review.score),
                          textShadow: `0 0 30px ${scoreColor(review.score)}55`,
                        }}
                      >
                        {review.score}
                      </div>
                      <div className="text-xs text-[#4ade80] mt-1">/ 100</div>
                    </div>
                    <div
                      className="col-span-2 p-5"
                      style={{ background: "#02050a" }}
                    >
                      <div className="text-xs tracking-[0.2em] text-[#4ade80] uppercase mb-2">
                        SUMMARY
                      </div>
                      <p className="text-base text-[#bbf7d0] leading-6 mb-3">
                        {review.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {review.positives?.map((p, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-0.5 tracking-widest"
                            style={{
                              background: "rgba(0,255,136,0.07)",
                              border: "1px solid rgba(0,255,136,0.15)",
                              color: "#00ff88",
                            }}
                          >
                            ✓ {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={genTests}
                      disabled={testLoading}
                      className="flex items-center gap-2 px-4 py-2 text-sm tracking-[0.15em] uppercase text-black font-bold hover:scale-[1.03] transition-all"
                      style={{
                        background: "linear-gradient(90deg,#00ff88,#00c8ff)",
                      }}
                    >
                      <FlaskConical size={16} />
                      {testLoading ? "GENERATING..." : "GEN TESTS"}
                    </button>

                    <button
                      onClick={() => setActiveTab("chat")}
                      className="flex items-center gap-2 px-4 py-2 text-sm tracking-[0.15em] uppercase text-[#00c8ff] border border-[#0f3a20] hover:border-[#00c8ff] hover:bg-[#001a2a] hover:shadow-[0_0_10px_#00c8ff55] transition-all"
                    >
                      <MessageSquare size={16} />
                      CHAT
                    </button>

                    <button
                      onClick={toggleShare}
                      className={`flex items-center gap-2 px-4 py-2 text-sm tracking-[0.15em] uppercase transition-all border ${
                        review.isPublic
                          ? "border-[#00ff88] text-[#00ff88] bg-[#001a0d]"
                          : "border-[#0f3a20] text-[#4ade80] hover:border-[#00ff88] hover:text-[#00ff88]"
                      }`}
                    >
                      <Share2 size={16} />
                      {review.isPublic ? "SHARED" : "SHARE"}
                    </button>

                    <button
                      onClick={() =>
                        navigator.clipboard?.writeText(review.refactored)
                      }
                      className="flex items-center gap-2 px-4 py-2 text-sm tracking-[0.15em] uppercase text-[#4ade80] border border-[#0f2a1a] hover:text-[#00ff88] hover:border-[#00ff88] hover:shadow-[0_0_10px_#00ff8855] transition-all"
                    >
                      <Clipboard size={16} />
                      COPY
                    </button>
                  </div>

                  {/* Category filters */}
                  <div className="flex gap-1.5 flex-wrap">
                    {(
                      [
                        "all",
                        "bugs",
                        "security",
                        "performance",
                        "style",
                        "refactor",
                      ] as const
                    ).map((cat) => {
                      const count =
                        cat === "all"
                          ? review.issues?.length
                          : review.issues?.filter((i) => i.category === cat)
                              .length;

                      if (cat !== "all" && !count) return null;

                      return (
                        <button
                          key={cat}
                          onClick={() => setCatFilter(cat)}
                          className={`px-3 py-1 text-xs tracking-[0.15em] uppercase transition-all border ${
                            catFilter === cat
                              ? "border-[#00ff88] text-[#00ff88] bg-[#001a0d]"
                              : "border-[#0f2a1a] text-[#4ade80] hover:border-[#00ff88] hover:text-[#00ff88]"
                          }`}
                        >
                          {cat === "all"
                            ? "ALL"
                            : CAT_ICON[cat as keyof typeof CAT_ICON]}{" "}
                          {cat.toUpperCase()} ({count})
                        </button>
                      );
                    })}
                  </div>

                  {/* Issues */}
                  <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                    {filtered.map((issue, i) => (
                      <div
                        key={i}
                        className="border-l-2 p-3 sm:p-4 rounded-sm"
                        style={{
                          borderColor: SEV_COLOR[issue.severity],
                          background: "#02050a",
                          borderTop: "1px solid #0a1a10",
                          borderRight: "1px solid #0a1a10",
                          borderBottom: "1px solid #0a1a10",
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="group-hover:drop-shadow-[0_0_6px_currentColor] transition-all">
                              {CAT_ICON[issue.category as Category]}
                            </span>
                            <span className="text-base font-bold text-white tracking-wide">
                              {issue.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-2">
                            <span className="text-xs text-[#4ade80]">
                              {issue.line}
                            </span>
                            <span
                              className="text-[8px] font-black tracking-widest px-1.5 py-0.5"
                              style={{
                                background: `${SEV_COLOR[issue.severity]}18`,
                                color: SEV_COLOR[issue.severity],
                              }}
                            >
                              {issue.severity?.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <p className="text-base text-[#86efac] leading-5 mb-2">
                          {issue.description}
                        </p>
                        {issue.fix && (
                          <div
                            className="border border-[#0a2a10] p-3"
                            style={{ background: "#010306" }}
                          >
                            <div className="flex items-center gap-2 text-[#00ff88] text-sm uppercase mb-1">
                              <Sparkles size={14} />
                              FIX
                            </div>
                            <pre
                              className="text-sm text-[#2a6a3a] whitespace-pre-wrap"
                              style={{ fontFamily: "'Courier New',monospace" }}
                            >
                              {issue.fix}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                    {filtered.length === 0 && (
                      <div className="text-center py-8 text-[#4ade80] text-sm tracking-widest uppercase">
                        No issues in this category ✓
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── HISTORY TAB ── */}
        {activeTab === "history" && (
          <div>
            <div className="text-xs tracking-[0.3em] text-[#4ade80] uppercase mb-6">
              // REVIEW HISTORY — {history.length} REVIEWS
            </div>
            {history.length === 0 ? (
              <div
                className="border border-[#0f2a1a] p-16 text-center"
                style={{ background: "#02050a" }}
              >
                <div className="text-3xl mb-3 opacity-20">
                  <BarChart3 size={40} className="opacity-20 text-[#00ff88]" />
                </div>
                <div className="text-sm tracking-widest text-[#4ade80] uppercase">
                  No reviews yet. Start reviewing code!
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {history.map((r) => (
                  <div
                    key={r._id}
                    className="border border-[#0f2a1a] p-5 group hover:border-[#00ff88] transition-colors cursor-pointer"
                    style={{ background: "#02050a" }}
                    onClick={() => {
                      setReview(r);
                      setActiveTab("reviewer");
                    }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span
                          className="text-xs px-2 py-0.5 tracking-widest uppercase"
                          style={{
                            background: "rgba(0,255,136,0.07)",
                            border: "1px solid rgba(0,255,136,0.12)",
                            color: "#00ff88",
                          }}
                        >
                          {r.language}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-2xl font-black"
                          style={{ color: scoreColor(r.score) }}
                        >
                          {r.score}
                        </span>
                        <span className="text-xs text-[#4ade80]">/100</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#2a4a3a] leading-5 mb-3 line-clamp-2">
                      {r.summary}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#4ade80]">
                        {r.issues?.length || 0} issues ·{" "}
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteReview(r._id);
                        }}
                        className="text-xs text-[#1a2a1a] hover:text-[#ff5f57] transition-colors uppercase tracking-widest opacity-0 group-hover:opacity-100"
                      >
                        DELETE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── UNIT TESTS TAB ── */}
        {activeTab === "tests" && (
          <div>
            <div className="text-xs tracking-[0.3em] text-[#4ade80] uppercase mb-6">
              // AI-GENERATED UNIT TESTS
            </div>
            {!review ? (
              <div
                className="border border-[#0f2a1a] p-16 text-center"
                style={{ background: "#02050a" }}
              >
                <div className="text-3xl mb-3 opacity-20">
                  <FlaskConical
                    size={40}
                    className="opacity-20 text-[#00ff88]"
                  />
                </div>
                <div className="text-sm tracking-widest text-[#4ade80] uppercase">
                  Run a review first to generate tests.
                </div>
              </div>
            ) : !review.unitTests ? (
              <div
                className="border border-[#0f2a1a] p-16 text-center"
                style={{ background: "#02050a" }}
              >
                <div className="text-3xl mb-4 opacity-20">
                  <FlaskConical
                    size={40}
                    className="opacity-20 text-[#00ff88]"
                  />
                </div>
                <div className="text-sm tracking-widest text-[#4ade80] uppercase mb-6">
                  No tests yet for this review.
                </div>
                <button
                  onClick={genTests}
                  disabled={testLoading}
                  className="px-8 py-3 text-sm font-black tracking-[0.2em] uppercase text-black hover:opacity-90 transition-opacity flex items-center gap-2"
                  style={{
                    background: "linear-gradient(90deg,#00ff88,#00c8ff)",
                  }}
                >
                  <FlaskConical size={16} />
                  {testLoading ? "GENERATING..." : "GENERATE UNIT TESTS"}
                </button>
              </div>
            ) : (
              <div
                className="border border-[#0f3a20]"
                style={{ background: "#02050a" }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3 border-b border-[#0a1a10]"
                  style={{ background: "rgba(0,255,136,0.02)" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                    <span className="text-xs tracking-[0.25em] text-[#00ff88] uppercase">
                      {review.language} — TESTS GENERATED
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      navigator.clipboard?.writeText(review.unitTests || "")
                    }
                    className="text-xs tracking-widest text-[#4ade80] border border-[#0f2a1a] px-3 py-1 hover:text-[#00ff88] hover:border-[#00ff88] transition-colors uppercase"
                  >
                    COPY
                  </button>
                </div>
                <pre
                  className="p-6 text-base text-[#3a7a4a] leading-6 overflow-x-auto whitespace-pre-wrap"
                  style={{ fontFamily: "'Courier New',monospace" }}
                >
                  {review.unitTests}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* ── CHAT TAB ── */}
        {activeTab === "chat" && (
          <div
            className="flex flex-col"
            style={{ height: "calc(100vh - 180px)" }}
          >
            <div className="text-xs tracking-[0.3em] text-[#4ade80] uppercase mb-4">
              // AI CHAT — ASK ABOUT YOUR CODE
            </div>
            {!review ? (
              <div
                className="border border-[#0f2a1a] flex-1 flex items-center justify-center"
                style={{ background: "#02050a" }}
              >
                <div className="text-center">
                  <div className="text-3xl mb-3 opacity-20">
                    <MessageSquare
                      size={40}
                      className="opacity-20 text-[#00ff88]"
                    />
                  </div>
                  <div className="text-sm tracking-widest text-[#4ade80] uppercase">
                    Run a review first to start chatting.
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Chat history */}
                <div
                  className="flex-1 overflow-y-auto border border-[#0f2a1a] p-4 space-y-4 mb-3"
                  style={{ background: "#02050a" }}
                >
                  {(!review.chatHistory || review.chatHistory.length === 0) && (
                    <div className="text-center py-12">
                      <div className="text-sm tracking-widest text-[#4ade80] uppercase mb-3">
                        Start asking about your code
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {[
                          "Why is line 5 a bug?",
                          "How do I fix the security issue?",
                          "Explain the refactored version",
                          "What tests should I add?",
                        ].map((q) => (
                          <button
                            key={q}
                            onClick={() => setChatInput(q)}
                            className="px-3 py-1.5 text-xs tracking-widest text-[#4ade80] border border-[#0f2a1a] hover:border-[#00ff88] hover:text-[#00ff88] transition-colors uppercase"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {review.chatHistory?.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] p-3 sm:p-4 text-sm sm:text-base leading-5 sm:leading-6 ${
                          msg.role === "user"
                            ? "text-black font-bold"
                            : "border border-[#0f2a1a] text-[#bbf7d0]"
                        }`}
                        style={
                          msg.role === "user"
                            ? {
                                background:
                                  "linear-gradient(90deg,#00ff88,#00c8ff)",
                              }
                            : { background: "#010306" }
                        }
                      >
                        {msg.role === "assistant" && (
                          <div className="text-[8px] text-[#00ff88] tracking-[0.2em] uppercase mb-2">
                            CODELENS AI
                          </div>
                        )}
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div
                        className="border border-[#0f2a1a] p-4"
                        style={{ background: "#010306" }}
                      >
                        <div className="text-[8px] text-[#00ff88] tracking-[0.2em] uppercase mb-2">
                          CODELENS AI
                        </div>
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <div
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-bounce"
                              style={{ animationDelay: `${i * 0.15}s` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
                {/* Input */}
                <div
                  className="flex gap-2 border border-[#0f2a1a]"
                  style={{ background: "#02050a" }}
                >
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      !e.shiftKey &&
                      (e.preventDefault(), sendChat())
                    }
                    placeholder="Ask anything about your code..."
                    className="flex-1 bg-transparent text-sm sm:text-base text-white px-3 sm:px-4 py-2.5 sm:py-3 outline-none"
                  />
                  <button
                    onClick={sendChat}
                    disabled={chatLoading || !chatInput.trim()}
                    className="px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-black disabled:opacity-40 hover:opacity-90 transition-opacity shrink-0"
                    style={{
                      background: "linear-gradient(90deg,#00ff88,#00c8ff)",
                    }}
                  >
                    SEND →
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
