import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AIChat from "@/components/AIChat";

export const metadata: Metadata = {
  title: "Madhu Sudhan Reddy | Civil Engineer · BIM Specialist · Structural Design",
  description:
    "Portfolio of Madhu Sudhan Reddy — Civil Engineer specializing in BIM, structural design, architectural planning and AI-assisted engineering. Based in Hyderabad, India.",
  keywords: ["civil engineer", "BIM", "structural design", "Revit", "ETABS", "house planning", "Hyderabad"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#111315] text-white antialiased">
        <Nav />
        {children}
        <Footer />
        <AIChat />
      </body>
    </html>
  );
}
