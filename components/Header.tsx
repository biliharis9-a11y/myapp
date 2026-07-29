"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME, NAV_LINKS } from "@/data/constants";
import { FontSizeControl } from "./FontSizeControl";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top row: logo + font control */}
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-bold text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
            aria-label={`${SITE_NAME} ホームへ`}
          >
            {SITE_NAME}
          </Link>

          <div className="flex items-center gap-4">
            <FontSizeControl />
            {/* Hamburger (mobile) */}
            <button
              className="sm:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className="text-2xl">{mobileOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Desktop nav */}
        <nav aria-label="メインナビゲーション" className="hidden sm:flex gap-1 pb-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-md text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="モバイルナビゲーション" className="sm:hidden border-t border-gray-200 bg-white">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-4 text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium border-b border-gray-100 last:border-b-0 focus:outline-none focus:ring-inset focus:ring-2 focus:ring-green-500 min-h-[44px] flex items-center"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
