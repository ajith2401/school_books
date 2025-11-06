import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TNPSC & SSC Education App - தமிழ்நாடு பொது சேவை",
  description: "Complete preparation platform for TNPSC Group 1, 2, 2A, 4, VAO and SSC exams. 40,000+ questions in Tamil & English.",
  keywords: "TNPSC, SSC, Group 4, VAO, Tamil Nadu PSC, Government Jobs, Tamil, English",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
