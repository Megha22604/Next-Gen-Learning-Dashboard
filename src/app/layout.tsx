import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Student Dashboard | LearnFlow",
  description: "A dark Bento-style learning dashboard built with Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-stone-950 text-stone-100 antialiased">
        {children}
      </body>
    </html>
  );
}
