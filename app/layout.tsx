import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitPulse — Weekly GitHub Digest for Engineering Managers",
  description:
    "Every Monday morning: who merged what, PR cycle times, stuck PRs, and commit activity for your whole team. $19/mo flat per team.",
  openGraph: {
    title: "GitPulse — Weekly GitHub Digest for Engineering Managers",
    description:
      "Stop digging through GitHub all week. Get a clear Monday morning digest of who shipped what, who's stuck, and where the bottlenecks are.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>{children}</body>
    </html>
  );
}
