import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./styles/globals.css";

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
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
