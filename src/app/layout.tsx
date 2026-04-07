import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BriefKit — Get better briefs. Ship better work.",
  description:
    "Stop chasing clients for information. BriefKit helps agencies and freelancers collect structured creative briefs that actually move projects forward.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
