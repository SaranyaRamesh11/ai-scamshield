import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "AI ScamShield",
  description: "AI-powered scam and phishing detection platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body className="bg-black text-white min-h-screen">

        <Navbar />

        <Toaster
          richColors
          position="top-right"
        />

        <main>
          {children}
        </main>

        <Footer />

      </body>

    </html>
  );
}