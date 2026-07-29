// ============================================================
// UI 文字列・定数の一元管理ファイル
// すべてのページ・コンポーネントはここからインポートしてください
// ============================================================

export const SITE_NAME = "いすえらび.jp";
export const SITE_TAGLINE = "シニアと介護者のための椅子選びガイド";
export const SITE_DESCRIPTION =
  "高齢者・介護者向けの椅子選びを徹底サポート。立ち上がり補助・腰痛対策・省スペースなど目的別に最適な椅子をご提案します。";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://isuierabi.jp";
export const SITE_AUTHOR = "いすえらび編集部";

// アフィリエイト開示テキスト（FTC・景品表示法対応）
export const AFFILIATE_DISCLOSURE_SHORT =
  "※このページにはアフィリエイトリンクが含まれています。リンク経由でご購入いただくと、当サイトに少額の紹介料が発生します。商品の評価・推薦に影響はありません。";

export const AFFILIATE_DISCLOSURE_FULL =
  "当サイト（いすえらび.jp）は、Amazon アソシエイト・プログラムおよび楽天アフィリエイトに参加しています。" +
  "商品リンクをクリックしてご購入いただいた場合、当サイトに販売手数料が支払われることがあります。" +
  "ただし、この仕組みは掲載商品の選定・評価・推薦に一切影響を与えていません。" +
  "読者の皆さまに最も役立つ情報をお届けすることを最優先にしています。";

// 医療免責事項
export const MEDICAL_DISCLAIMER =
  "このサイトの情報は一般的な参考情報であり、医療・リハビリの専門的アドバイスに代わるものではありません。" +
  "身体機能や疾患にお悩みの方は、かかりつけ医や理学療法士・作業療法士にご相談ください。";

// 価格注意書き
export const PRICE_NOTE =
  "※価格・在庫状況は変動します。最新情報は各販売店でご確認ください。";

// ナビゲーション
export const NAV_LINKS = [
  { label: "ホーム", href: "/" },
  { label: "椅子診断ツール", href: "/chair-finder" },
  { label: "椅子の種類ガイド", href: "/chairs" },
  { label: "お役立ち記事", href: "/articles" },
  { label: "このサイトについて", href: "/about" },
  { label: "お問い合わせ", href: "/contact" },
];

export const FOOTER_LINKS = [
  { label: "アフィリエイト開示", href: "/disclosure" },
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
  { label: "お問い合わせ", href: "/contact" },
];
