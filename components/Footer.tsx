import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, FOOTER_LINKS, AFFILIATE_DISCLOSURE_SHORT } from "@/data/constants";

export function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg mb-2">{SITE_NAME}</p>
            <p className="text-sm leading-relaxed">{SITE_TAGLINE}</p>
            <p className="text-xs mt-3 leading-relaxed text-gray-400">{AFFILIATE_DISCLOSURE_SHORT}</p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold mb-3">リンク</p>
            <nav aria-label="フッターナビゲーション">
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-white focus:outline-none focus:ring-2 focus:ring-green-400 rounded underline underline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Medical disclaimer */}
          <div>
            <p className="text-white font-semibold mb-3">ご注意</p>
            <p className="text-xs leading-relaxed text-gray-400">
              本サイトの情報は一般的な参考情報であり、医療・リハビリの専門的アドバイスに代わるものではありません。
              身体機能や疾患にお悩みの方は、かかりつけ医や理学療法士・作業療法士にご相談ください。
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-xs text-gray-500 text-center">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
