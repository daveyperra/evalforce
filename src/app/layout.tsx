import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EvalForce — The Engine for GenAI Accountability",
  description:
    "Automated evaluation pipelines that replace vibe-checks with mathematical proof your agents are production-ready.",
  openGraph: {
    title: "EvalForce — The Engine for GenAI Accountability",
    description:
      "Automated evaluation pipelines that replace vibe-checks with mathematical proof your agents are production-ready.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
