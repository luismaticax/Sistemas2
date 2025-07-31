import React from "react";

/**
 * Footer component for the landing page. Includes copyright and contact info.
 * Usage: Place <Footer /> at the bottom of your main layout or landing page.
 */
const Footer = () => (
  <footer className="bg-orange-50 border-t border-orange-100">
    <div className="w-full h-0.5 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 mb-2"></div>
    <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px] py-6 flex flex-col items-center gap-2 text-center">
      <span className="text-sm text-muted-foreground font-medium">
        © 2025 NerddySpanish
      </span>
      <div className="flex items-center justify-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#EA4335"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        <span className="text-sm text-muted-foreground">
          {"Need help deciding? We're happy to advise – contact us at"}&nbsp;
          <a
            href="mailto:nerdyspanish@gmail.com"
            className="text-orange-600 hover:text-orange-700 font-medium underline"
          >
            nerdyspanish@gmail.com
          </a>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
