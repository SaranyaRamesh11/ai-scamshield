"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Analyze",
    href: "/analyze",
  },
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Chatbot",
    href: "/chatbot",
  },
];

export default function Navbar() {

  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-gray-800 bg-black/60">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        <Link
          href="/"
          className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
        >
          AI ScamShield
        </Link>

        <div className="flex gap-4">

          {links.map((link) => (

            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl transition duration-300 ${
                pathname === link.href
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              {link.name}
            </Link>

          ))}

        </div>

      </div>

    </nav>
  );
}