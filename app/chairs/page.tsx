import type { Metadata } from "next";
import Link from "next/link";
import { CHAIR_TYPES } from "@/data/chairTypes";
import { SITE_NAME } from "@/data/constants";

export const metadata: Metadata = {
  title: `椅子の種類ガイド一覧 | ${SITE_NAME}`,
  description:
    "立ち上がり補助リフトチェア、ハイシート肘付き椅子、腰痛対策チェア、移乗補助チェア、ゼログラビティリクライナーなど、シニア・介護向けの椅子タイプを網羅的に解説します。",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "シニア向け椅子タイプ一覧",
  itemListElement: CHAIR_TYPES.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://isuierabi.jp"}/chairs/${c.slug}`,
  })),
};

export default function ChairsIndexPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <h1 className="text-3xl font-bold text-gray-900 mb-3">椅子の種類ガイド</h1>
      <p className="text-gray-600 leading-relaxed mb-10">
        シニアの方・介護者の方向けに選定した5種類の椅子カテゴリーをご紹介します。
        それぞれのガイドページでは、「どんな方に向いているか」「何を比較すればいいか」「代表商品のメリット・デメリット」を詳しく解説しています。
      </p>
      <div className="space-y-5">
        {CHAIR_TYPES.map((chairType) => (
          <Link
            key={chairType.id}
            href={`/chairs/${chairType.slug}`}
            className="group flex items-start gap-5 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
          >
            <span className="text-5xl flex-shrink-0 mt-1" aria-hidden="true">{chairType.icon}</span>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-1">
                {chairType.name}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">{chairType.shortDescription}</p>
              <div className="flex flex-wrap gap-2">
                {chairType.whoItSuits.slice(0, 2).map((s, i) => (
                  <span key={i} className="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-1">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-green-600 font-medium">詳しいガイドを読む →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
