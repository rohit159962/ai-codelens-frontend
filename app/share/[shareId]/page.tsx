"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

const SEVERITY_COLOR: Record<string, string> = {
  critical: "#ff4d4d",
  warning: "#ffad33",
  info: "#00d9f5",
};

export default function SharedReview({
  params,
}: {
  params: { shareId: string };
}) {
  const [review, setReview] = useState<any>(null);
  const [error, setError] = useState("");
  const scoreColor = (s: number) =>
    s >= 80 ? "#00f5a0" : s >= 50 ? "#ffad33" : "#ff4d4d";

  useEffect(() => {
    api
      .get(`/reviews/share/${params.shareId}`)
      .then((r) => setReview(r.data))
      .catch(() => setError("Review not found or no longer public."));
  }, [params.shareId]);

  if (error)
    return (
      <div
        className="min-h-screen bg-[#070710] flex items-center justify-center text-white/40 text-sm tracking-widest"
        style={{ fontFamily: "monospace" }}
      >
        {error}
      </div>
    );
  if (!review)
    return (
      <div
        className="min-h-screen bg-[#070710] flex items-center justify-center text-[#00f5a0] text-sm tracking-widest animate-pulse"
        style={{ fontFamily: "monospace" }}
      >
        LOADING...
      </div>
    );

  return (
    <div
      className="min-h-screen bg-[#070710] text-white py-12 px-6 max-w-4xl mx-auto"
      style={{ fontFamily: "'Courier New', monospace" }}
    >
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="text-sm tracking-[0.4em] text-[#00f5a0] uppercase">
          // shared review · codelens
        </div>
        <h1 className="text-3xl font-black text-white">
          {review.language} Code Review
        </h1>
        <p className="text-base text-white/30">
          Reviewed by {review.user?.name} ·{" "}
          {new Date(review.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Score */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div
          className="border border-white/8 p-6 flex flex-col items-center"
          style={{ background: "#0d0d17" }}
        >
          <div className="text-xs tracking-[0.3em] text-white/25 uppercase mb-2">
            Score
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
          <div className="text-xs text-white/20">/100</div>
        </div>
        <div
          className="col-span-2 border border-white/8 p-6 space-y-3"
          style={{ background: "#0d0d17" }}
        >
          <div className="text-xs tracking-[0.3em] text-white/25 uppercase">
            Summary
          </div>
          <p className="text-[13px] text-white/60 leading-relaxed">
            {review.summary}
          </p>
        </div>
      </div>

      {/* Issues */}
      <div className="space-y-3 mb-8">
        <div className="text-sm tracking-[0.3em] text-white/30 uppercase">
          {review.issues?.length} Issues Found
        </div>
        {review.issues?.map((issue: any, i: number) => (
          <div
            key={i}
            className="border border-white/5 p-5"
            style={{
              background: "#0d0d17",
              borderLeft: `3px solid ${SEVERITY_COLOR[issue.severity] || "#444"}`,
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-[13px] text-white/80 font-bold">
                {issue.title}
              </span>
              <span
                className="text-xs px-2 py-0.5 font-bold uppercase"
                style={{
                  background: `${SEVERITY_COLOR[issue.severity]}15`,
                  color: SEVERITY_COLOR[issue.severity],
                }}
              >
                {issue.severity}
              </span>
            </div>
            <p className="text-base text-white/40 leading-relaxed">
              {issue.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center pt-8 border-t border-white/5">
        <a
          href="/register"
          className="inline-flex items-center gap-2 px-6 py-3 text-base tracking-[0.2em] uppercase font-bold text-[#070710]"
          style={{ background: "linear-gradient(135deg,#00f5a0,#00d9f5)" }}
        >
          Review Your Own Code → Free
        </a>
      </div>
    </div>
  );
}
