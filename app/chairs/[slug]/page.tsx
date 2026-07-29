import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CHAIR_TYPES, getChairTypeBySlug } from "@/data/chairTypes";
import { getProductsByChairType } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SITE_NAME, MEDICAL_DISCLAIMER, AFFILIATE_DISCLOSURE_SHORT } from "@/data/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CHAIR_TYPES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const chairType = getChairTypeBySlug(slug);
  if (!chairType) return {};
  return {
    title: `${chairType.name}の選び方・おすすめ商品比較 | ${SITE_NAME}`,
    description: `${chairType.shortDescription} ${chairType.whoItSuits[0]}に最適な椅子の選び方、比較すべきポイント、代表商品のメリット・デメリットを詳しく解説します。`,
  };
}

export default async function ChairTypePage({ params }: Props) {
  const { slug } = await params;
  const chairType = getChairTypeBySlug(slug);
  if (!chairType) notFound();

  const products = getProductsByChairType(chairType.id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://isuierabi.jp";

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${chairType.name}の選び方・おすすめ商品比較`,
    description: chairType.shortDescription,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${siteUrl}/chairs/${slug}`,
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: chairType.commonMistakes.map((m, i) => ({
      "@type": "Question",
      name: `よくある失敗 ${i + 1}：${m}`,
      acceptedAnswer: {
        "@type": "Answer",
        text: m,
      },
    })),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />

      {/* Breadcrumb */}
      <nav aria-label="パンくずリスト" className="mb-6 text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/" className="hover:text-green-700 underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded">ホーム</Link></li>
          <li aria-hidden="true"> › </li>
          <li><Link href="/chairs" className="hover:text-green-700 underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded">椅子の種類ガイド</Link></li>
          <li aria-hidden="true"> › </li>
          <li aria-current="page" className="text-gray-700">{chairType.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-5xl" aria-hidden="true">{chairType.icon}</span>
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">{chairType.name}</h1>
        </div>
        <p className="text-lg text-gray-700 leading-relaxed">{chairType.shortDescription}</p>
      </header>

      {/* Medical disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900 leading-relaxed mb-8">
        <strong>ご注意：</strong>{MEDICAL_DISCLAIMER}
      </div>

      {/* Long description */}
      <section className="mb-10" aria-label="この椅子タイプについて">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">この椅子タイプとは？</h2>
        <p className="text-gray-700 leading-relaxed">{chairType.longDescription}</p>
      </section>

      {/* Who it suits */}
      <section className="mb-10" aria-label="こんな方に向いています">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">こんな方に向いています</h2>
        <ul className="space-y-2">
          {chairType.whoItSuits.map((person, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-700">
              <span className="mt-1 text-green-600 font-bold text-lg" aria-hidden="true">✔</span>
              <span>{person}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* What to look for */}
      <section className="mb-10" aria-label="選ぶときのポイント">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">選ぶときの5つのポイント</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "座面の高さ", content: chairType.whatToLookFor.seatHeight },
            { label: "肘掛けのデザイン", content: chairType.whatToLookFor.armrestDesign },
            { label: "生地・素材", content: chairType.whatToLookFor.fabric },
            { label: "耐荷重", content: chairType.whatToLookFor.weightCapacity },
            { label: "設置スペース", content: chairType.whatToLookFor.footprint },
          ].map((item) => (
            <div key={item.label} className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h3 className="font-bold text-green-800 mb-1">{item.label}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key features */}
      <section className="mb-10" aria-label="主な機能・特徴">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">主な機能・特徴</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chairType.keyFeatures.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm text-gray-700">
              <span className="text-green-500 font-bold" aria-hidden="true">◆</span>
              {feature}
            </li>
          ))}
        </ul>
      </section>

      {/* Common mistakes */}
      <section className="mb-10" aria-label="よくある購入後の後悔">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">購入前に確認！よくある後悔ポイント</h2>
        <ul className="space-y-3">
          {chairType.commonMistakes.map((mistake, i) => (
            <li key={i} className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-gray-700">
              <span className="text-red-500 font-bold text-lg mt-0.5" aria-hidden="true">⚠</span>
              <span>{mistake}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Products */}
      {products.length > 0 && (
        <section className="mb-10" aria-label="おすすめ商品の比較">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">代表的な商品の比較</h2>
          <p className="text-sm text-gray-600 mb-2">{AFFILIATE_DISCLOSURE_SHORT}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA: finder */}
      <div className="bg-green-600 text-white rounded-2xl p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">どの椅子タイプが自分に合うか迷っていますか？</h2>
        <p>4つの質問に答えるだけで、あなたにぴったりの椅子タイプを診断します。</p>
        <Link
          href="/chair-finder"
          className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 bg-white text-green-700 font-bold rounded-xl hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
        >
          椅子診断ツールを使う →
        </Link>
      </div>
    </div>
  );
}
