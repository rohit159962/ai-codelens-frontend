"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Account created.");
      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050508] font-mono flex items-center justify-center relative overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,136,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.04) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 w-[600px] h-[600px]"
        style={{
          background:
            "radial-gradient(circle at 100% 100%,rgba(0,200,255,0.07) 0%,transparent 65%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div
              className="w-8 h-8 rounded flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#00ff88,#00c8ff)" }}
            >
              <span className="text-black text-xs font-black">CL</span>
            </div>
            <span className="text-[#00ff88] font-black tracking-[0.25em] text-sm">
              CODE<span className="text-white">LENS</span>
            </span>
          </Link>
          <div className="text-sm tracking-[0.3em] text-[#4ade80] uppercase mb-2">
            // NEW ACCOUNT
          </div>
          <h1 className="text-3xl font-black uppercase text-white">
            Start reviewing.
          </h1>
        </div>

        <div
          className="border border-[#0f3a20] p-8"
          style={{
            background: "#02050a",
            boxShadow: "0 0 60px rgba(0,255,136,0.05)",
          }}
        >
          <form onSubmit={handle} className="space-y-5">
            {[
              {
                name: "name",
                label: "FULL NAME",
                type: "text",
                ph: "Jane Smith",
              },
              {
                name: "email",
                label: "EMAIL",
                type: "email",
                ph: "you@example.com",
              },
              {
                name: "password",
                label: "PASSWORD",
                type: "password",
                ph: "min. 6 characters",
              },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs tracking-[0.25em] text-[#4ade80] uppercase mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.ph}
                  value={(form as any)[f.name]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [f.name]: e.target.value }))
                  }
                  className="w-full bg-[#050508] border border-[#0f2a1a] text-white text-sm px-4 py-3 outline-none focus:border-[#00ff88] transition-colors placeholder-[#1a2a1a]"
                  required
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-xs font-black tracking-[0.2em] uppercase text-black disabled:opacity-50 hover:opacity-90 transition-opacity mt-2"
              style={{ background: "linear-gradient(90deg,#00ff88,#00c8ff)" }}
            >
              {loading ? "CREATING ACCOUNT..." : "▶ CREATE ACCOUNT"}
            </button>
          </form>
          <div className="mt-6 pt-5 border-t border-[#0a1a10] text-center">
            <span className="text-sm text-[#4ade80] tracking-widest uppercase">
              Already have an account?{" "}
            </span>
            <Link
              href="/login"
              className="text-sm text-[#00ff88] tracking-widest uppercase hover:underline"
            >
              LOGIN →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
