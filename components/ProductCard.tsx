import type { Product } from "@/data/products";
import { BuyLinks } from "./BuyLinks";
import { CHAIR_TYPES } from "@/data/chairTypes";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  showChairTypeLink?: boolean;
}

const SPEC_LABELS: Record<string, string> = {
  seatHeight: "座面高",
  dimensions: "サイズ",
  weight: "重量",
  weightCapacity: "耐荷重",
  reclining: "リクライニング",
  material: "素材",
  power: "電源",
  warranty: "保証",
};

export function ProductCard({ product, showChairTypeLink = false }: ProductCardProps) {
  const chairType = CHAIR_TYPES.find((c) => c.id === product.chairType);

  return (
    <article
      aria-label={product.name}
      className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col"
    >
      {/* Image placeholder */}
      <div
        className="h-48 bg-gradient-to-br from-green-50 to-green-100 flex flex-col items-center justify-center gap-2"
        role="img"
        aria-label={`${product.name}の商品画像`}
      >
        <span className="text-5xl" aria-hidden="true">
          {chairType?.icon ?? "🪑"}
        </span>
        <span className="text-xs text-green-700 font-medium px-4 text-center">{product.brand}</span>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-4">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{product.brand}</p>
          <h3 className="text-base font-bold text-gray-900 leading-snug">{product.name}</h3>
          {showChairTypeLink && chairType && (
            <Link
              href={`/chairs/${chairType.slug}`}
              className="inline-block mt-1 text-xs text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
            >
              {chairType.name} ガイドを見る →
            </Link>
          )}
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">{product.blurb}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-semibold text-green-700 mb-1">✔ メリット</p>
            <ul className="space-y-1">
              {product.pros.map((p, i) => (
                <li key={i} className="text-gray-700 leading-snug pl-3 border-l-2 border-green-200">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-red-600 mb-1">✘ デメリット</p>
            <ul className="space-y-1">
              {product.cons.map((c, i) => (
                <li key={i} className="text-gray-700 leading-snug pl-3 border-l-2 border-red-200">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <details className="text-sm">
          <summary className="cursor-pointer text-gray-600 hover:text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded py-1 min-h-[44px] flex items-center">
            スペック詳細を見る
          </summary>
          <dl className="mt-2 grid grid-cols-1 gap-y-1 text-xs text-gray-600">
            {Object.entries(product.specs).map(([key, val]) => {
              if (!val) return null;
              return (
                <div key={key} className="flex gap-2">
                  <dt className="font-medium text-gray-500 min-w-[80px] flex-shrink-0">
                    {SPEC_LABELS[key] ?? key}:
                  </dt>
                  <dd>{val}</dd>
                </div>
              );
            })}
          </dl>
        </details>

        <div className="flex-1" />

        <BuyLinks
          amazonUrl={product.amazonUrl}
          rakutenUrl={product.rakutenUrl}
          productName={product.name}
          priceBand={product.priceBand}
        />
      </div>
    </article>
  );
}
