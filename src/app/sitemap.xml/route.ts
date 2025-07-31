import { NextResponse } from "next/server";

// Add more routes as needed or generate dynamically
const pages = [
  "",
  "features/landing",
  // Add more static or dynamic routes here
];

export async function GET() {
  const baseUrl = "https://nerdyspanish.com"; // Change to your deployed URL

  const urls = pages
    .map(
      (page) => `\n    <url>\n      <loc>${baseUrl}/${page}</loc>\n      <changefreq>weekly</changefreq>\n      <priority>0.7</priority>\n    </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n    ${urls}\n  </urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
