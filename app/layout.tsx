import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${portfolio.name} — ${portfolio.title}`,
  description: portfolio.summary,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${portfolio.name} — ${portfolio.title}`,
    description: portfolio.summary,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Sidebar />
        <div className="main">{children}</div>
      </body>
    </html>
  );
}
