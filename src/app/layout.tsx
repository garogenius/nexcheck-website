import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexCheck — Secure Identity. Trusted Transactions.",
  description:
    "NexCheck provides advanced identity verification, fraud detection, bank directory intelligence, and transaction security for banks, fintechs, and digital enterprises.",
  keywords: [
    "Identity Verification",
    "KYC",
    "KYB",
    "Fraud Prevention",
    "Bank Directory",
    "Name Enquiry",
    "Idempotency",
    "Transaction Security",
    "Banking Intelligence",
    "Fintech Nigeria",
    "Africa Fintech Infrastructure",
  ],
  authors: [{ name: "NexCheck Technologies" }],
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/brand/logo-icon.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/brand/logo-icon.png`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F8FF] text-[#10234A] selection:bg-blue-600 selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
