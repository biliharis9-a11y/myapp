export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  tags: string[];
  readingTimeMinutes: number;
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "how-to-choose-chair-for-elderly",
    title: "高齢者の椅子選び完全ガイド｜失敗しないための7つのチェックポイント",
    description:
      "座面の高さから耐荷重・肘掛けの形状まで、シニアの椅子選びで確認すべきポイントをわかりやすく解説します。ご家族・介護者の方も必読です。",
    publishedAt: "2025-01-15",
    author: "いすえらび編集部",
    tags: ["椅子選び", "基礎知識", "介護"],
    readingTimeMinutes: 8,
  },
  {
    slug: "lift-chair-vs-high-seat",
    title: "リフトチェアとハイシート椅子、どちらを選ぶべき？徹底比較",
    description:
      "立ち上がり補助が必要な方向けに、電動リフトチェアとハイシート肘付き椅子の違い・メリット・費用感を正直に比較します。",
    publishedAt: "2025-02-01",
    author: "いすえらび編集部",
    tags: ["リフトチェア", "ハイシート", "比較"],
    readingTimeMinutes: 7,
  },
  {
    slug: "caregiver-guide-transfer-chair",
    title: "介護者必見｜移乗チェアの選び方と安全な移乗のコツ",
    description:
      "ベッドから車いすへの移乗を安全に行うための椅子選びと、介護者の腰痛を防ぐ移乗テクニックを解説します。",
    publishedAt: "2025-02-20",
    author: "いすえらび編集部",
    tags: ["移乗", "介護", "安全"],
    readingTimeMinutes: 6,
  },
];

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
