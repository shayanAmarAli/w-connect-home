import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { PendingNotice } from "@/components/pending-notice";

// Same families as the Wakeel Connect site: Inter for body/UI text, Manrope for headings and buttons.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "WakeelConnect — Legal Help. Made Easy.",
  description: "Find the right lawyer for your legal matter. Trusted, verified advocates across Pakistan, all in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="font-sans">
        {children}
        <PendingNotice />
      </body>
    </html>
  );
}
