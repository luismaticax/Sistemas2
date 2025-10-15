import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "NerdySpanish Crosstalk - Learn Spanish Through Comprehensible Input",
  description:
    "Master Spanish with NerdySpanish's Crosstalk method. Learn through live comprehensible input conversations - speak English while hearing Spanish. Perfect for beginners and intermediate learners.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${jakarta.variable} font-sans`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
