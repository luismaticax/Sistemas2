import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  return (
    <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white shadow">
      <div className="container mx-auto flex items-center justify-between gap-80 py-4 px-4">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center space-x-3 group">
          <Image
            src="/logo.png"
            alt="Logo"
            width={80}
            height={80}
            className={`shake`}
          />
          <span className="text-6xl bg-gradient-to-r from-[#FFA05B] to-[#5FE7F7] bg-clip-text text-transparent font-sans drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
            NerdySpanish
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex space-x-4">

        </nav>
      </div>
    </header>
  );
};

export default Header;
