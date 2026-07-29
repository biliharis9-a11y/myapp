// アフィリエイトリンク生成ヘルパー
// トラッキングIDはenv変数から読み込み、ここで一元管理します

const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG ?? "";
const RAKUTEN_ID = process.env.NEXT_PUBLIC_RAKUTEN_ID ?? "";
const RAKUTEN_APP_ID = process.env.NEXT_PUBLIC_RAKUTEN_APP_ID ?? "";

/**
 * AmazonのベースURLにアソシエイトタグを付与します。
 * URLにすでにクエリパラメータが含まれていても正しく動作します。
 */
export function buildAmazonUrl(baseUrl: string): string {
  if (!baseUrl || baseUrl.includes("PLACEHOLDER")) return baseUrl;
  if (!AMAZON_TAG) return baseUrl;
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}tag=${AMAZON_TAG}`;
}

/**
 * 楽天のベースURLにアフィリエイトIDを付与します。
 */
export function buildRakutenUrl(baseUrl: string): string {
  if (!baseUrl || baseUrl.includes("PLACEHOLDER")) return baseUrl;
  if (!RAKUTEN_ID) return baseUrl;
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}affiliateId=${RAKUTEN_ID}`;
}

/**
 * Amazonのdp URLかどうかを判定します（プレースホルダー検出用）
 */
export function isPlaceholderUrl(url: string): boolean {
  return url.includes("PLACEHOLDER");
}

export { RAKUTEN_APP_ID };
