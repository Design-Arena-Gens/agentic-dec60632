import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expense Dashboard",
  description: "Track your personal expenses with charts and insights.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="container-narrow py-8">
          <header className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-semibold tracking-tight">Expense Dashboard</h1>
            <a className="text-sm text-gray-500 hover:text-gray-700" href="https://vercel.com" target="_blank" rel="noreferrer">
              Powered by Next.js
            </a>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
