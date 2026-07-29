import type { Metadata } from "next";
import Link from "next/link";
import { CHAIR_TYPES } from "@/data/chairTypes";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SITE_NAME, SITE_DESCRIPTION, MEDICAL_DISCLAIMER } from "@/data/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} | シニア・介護者のための椅子選びガイド`,
  description: SITE_DESCRIPTION,
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://isuierabi.jp",
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-white py-16 px-4" aria-label="サイト紹介">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-green-800 leading-tight">
            お体に合った椅子が、<br className="hidden sm:block" />
            毎日の暮らしを変えます
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
            「立ち上がりが辛くなってきた」「腰が痛くて長く座れない」「介護で移乗が大変」——
            そんなお悩みを抱えるシニアの方・介護者の方に向けて、椅子選びの専門情報をわかりやすくお届けします。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/chair-finder"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-green-800 transition-colors"
            >
              🔍 椅子診断ツールを使う
            </Link>
            <Link
              href="/chairs"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3 border-2 border-green-600 text-green-700 hover:bg-green-50 font-bold text-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
            >
              椅子の種類を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Medical disclaimer */}
      <section className="max-w-4xl mx-auto px-4 mt-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900 leading-relaxed">
          <strong>ご注意：</strong>{MEDICAL_DISCLAIMER}
        </div>
      </section>

      {/* Chair types */}
      <section className="max-w-6xl mx-auto px-4 py-12" aria-label="椅子の種類ガイド">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">椅子の種類から探す</h2>
        <p className="text-gray-600 mb-8">目的・体の状態に合わせた5種類のガイドを用意しています。</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHAIR_TYPES.map((chairType) => (
            <Link
              key={chairType.id}
              href={`/chairs/${chairType.slug}`}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
            >
              <span className="text-4xl mb-3 block" aria-hidden="true">{chairType.icon}</span>
              <h3 className="font-bold text-gray-900 group-hover:text-green-700 transition-colors leading-snug mb-2">
                {chairType.name}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{chairType.shortDescription}</p>
              <p className="mt-3 text-sm text-green-600 font-medium">詳しく見る →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How to use finder */}
      <section className="bg-green-600 text-white py-14 px-4" aria-label="診断ツールのご案内">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-2xl font-bold">わからない方は「椅子診断ツール」へ</h2>
          <p className="leading-relaxed">
            「どの椅子タイプが自分に合うかわからない」という方は、4つの質問に答えるだけで
            あなたの状況にぴったりの椅子タイプを提案します。無料・登録不要です。
          </p>
          <Link
            href="/chair-finder"
            className="inline-flex items-center justify-center min-h-[52px] px-8 py-3 bg-white text-green-700 font-bold text-lg rounded-xl hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-white transition-colors shadow"
          >
            診断をはじめる（無料）
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-4 py-12" aria-label="注目の商品">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">おすすめ商品の紹介</h2>
        <p className="text-gray-600 mb-8">
          各ガイドページで詳細な比較をご覧いただけます。ここでは代表的な商品を一部ご紹介します。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showChairTypeLink />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/chairs"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2 border-2 border-green-600 text-green-700 rounded-xl hover:bg-green-50 font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
          >
            すべてのガイドを見る →
          </Link>
        </div>
      </section>

      {/* Why trust us */}
      <section className="bg-gray-100 py-12 px-4" aria-label="当サイトについて">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">なぜ「いすえらび.jp」を信頼できるのか</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: "📋",
                title: "リンクなしでも役立つ情報",
                body: "商品リンクを外しても読む価値のあるガイドを目指しています。購入比較表・失敗例・選び方のポイントを独自に執筆しています。",
              },
              {
                icon: "♿",
                title: "当事者視点の設計",
                body: "文字サイズ変更・高コントラスト・大きなボタンなど、実際に使う高齢者・介護者の方が快適に閲覧できるよう設計しています。",
              },
              {
                icon: "🔍",
                title: "正直なアフィリエイト開示",
                body: "当サイトは広告収入で運営しています。その旨を各商品の近くに明示しており、評価の中立性を損なわないよう努めています。",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 shadow-sm">
                <span className="text-3xl mb-3 block" aria-hidden="true">{item.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
