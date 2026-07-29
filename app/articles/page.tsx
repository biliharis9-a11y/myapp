import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { SITE_NAME } from "@/data/constants";

export const metadata: Metadata = {
  title: `お役立ち記事一覧 | ${SITE_NAME}`,
  description:
    "シニアの椅子選び・介護・立ち上がり補助に関する実用的なガイド記事を集めました。失敗しない選び方から比較まで。",
};

export default function ArticlesIndexPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">お役立ち記事</h1>
      <p className="text-gray-600 leading-relaxed mb-10">
        椅子選びの基礎知識から比較レビュー、介護の現場で役立つ情報まで、
        独自に執筆した記事をお届けします。
      </p>

      <div className="space-y-6">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-green-200 transition-all"
          >
            <div className="flex flex-wrap gap-2 mb-3">
              {article.tags.map((tag) => (
                <span key={tag} className="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
              <Link
                href={`/articles/${article.slug}`}
                className="hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
              >
                {article.title}
              </Link>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{article.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>
                {article.author} ・ {article.publishedAt} ・ 約{article.readingTimeMinutes}分
              </span>
              <Link
                href={`/articles/${article.slug}`}
                className="text-green-600 font-medium hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
              >
                続きを読む →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
