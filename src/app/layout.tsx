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
  title: "Learn Spanish with Nerddy | Crosstalk",
  description:
    "I'm Nerddy | Crosstalk, an online spanish teacher also on italki, and can help you improve your spanish skills according to your goals.",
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
