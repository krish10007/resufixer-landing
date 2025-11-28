import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plusjakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Resufixer – Student Resume Fixer & ATS Check",
  description:
    "Resufixer gives students and new grads a resume score, ATS check, and clear suggestions so you stop guessing what’s wrong with your resume.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
