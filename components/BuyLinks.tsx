import { buildAmazonUrl, buildRakutenUrl, isPlaceholderUrl } from "@/lib/affiliateLinks";
import { AFFILIATE_DISCLOSURE_SHORT, PRICE_NOTE } from "@/data/constants";

interface BuyLinksProps {
  amazonUrl: string;
  rakutenUrl: string;
  productName: string;
  priceBand?: string;
  showDisclosure?: boolean;
}

export function BuyLinks({
  amazonUrl,
  rakutenUrl,
  productName,
  priceBand,
  showDisclosure = true,
}: BuyLinksProps) {
  const finalAmazonUrl = buildAmazonUrl(amazonUrl);
  const finalRakutenUrl = buildRakutenUrl(rakutenUrl);
  const amazonPlaceholder = isPlaceholderUrl(amazonUrl);
  const rakutenPlaceholder = isPlaceholderUrl(rakutenUrl);

  return (
    <div className="space-y-3">
      {priceBand && (
        <p className="text-sm text-gray-600">
          <span className="font-medium">参考価格帯：</span>
          <span className="text-green-700 font-semibold">{priceBand}</span>
          <span className="ml-1 text-xs text-gray-500">（{PRICE_NOTE}）</span>
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        {!amazonPlaceholder && (
          <a
            href={finalAmazonUrl}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            aria-label={`${productName}をAmazonで見る（新しいタブで開きます）`}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-yellow-600 transition-colors text-sm"
          >
            <span aria-hidden="true">📦</span>
            Amazonで見る
          </a>
        )}
        {!rakutenPlaceholder && (
          <a
            href={finalRakutenUrl}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            aria-label={`${productName}を楽天市場で見る（新しいタブで開きます）`}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-red-800 transition-colors text-sm"
          >
            <span aria-hidden="true">🛒</span>
            楽天市場で見る
          </a>
        )}
        {amazonPlaceholder && rakutenPlaceholder && (
          <p className="text-sm text-gray-500 italic">（販売リンクは近日公開予定です）</p>
        )}
      </div>

      {showDisclosure && (
        <p className="text-xs text-gray-500 leading-relaxed border-l-2 border-gray-200 pl-3">
          {AFFILIATE_DISCLOSURE_SHORT}
        </p>
      )}
    </div>
  );
}
