import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/lib/AuthContext";

export const metadata: Metadata = {
  title: "CodeLens — AI Code Reviewer",
  description: "Get instant AI-powered code reviews, unit tests, and refactoring suggestions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#0d0d17",
                color: "#e0e0e0",
                border: "1px solid #2a2a3e",
                fontFamily: "monospace",
                fontSize: "13px",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
