import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { SITE_NAME } from "@/data/constants";
import { ArticleHowToChoose } from "@/content/articles/how-to-choose-chair-for-elderly";
import { ArticleLiftVsHighSeat } from "@/content/articles/lift-chair-vs-high-seat";
import { ArticleCaregiverTransfer } from "@/content/articles/caregiver-guide-transfer-chair";

const CONTENT_MAP: Record<string, React.ComponentType> = {
  "how-to-choose-chair-for-elderly": ArticleHowToChoose,
  "lift-chair-vs-high-seat": ArticleLiftVsHighSeat,
  "caregiver-guide-transfer-chair": ArticleCaregiverTransfer,
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} | ${SITE_NAME}`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const Content = CONTENT_MAP[slug];
  if (!Content) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://isuierabi.jp";

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${siteUrl}/articles/${slug}`,
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      {/* Breadcrumb */}
      <nav aria-label="パンくずリスト" className="mb-6 text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/" className="hover:text-green-700 underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded">ホーム</Link></li>
          <li aria-hidden="true"> › </li>
          <li><Link href="/articles" className="hover:text-green-700 underline focus:outline-none focus:ring-2 focus:ring-green-500 rounded">お役立ち記事</Link></li>
          <li aria-hidden="true"> › </li>
          <li aria-current="page" className="text-gray-700 truncate max-w-[200px]">{article.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.map((tag) => (
            <span key={tag} className="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-3 py-0.5">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">{article.title}</h1>
        <div className="flex flex-wrap gap-3 text-sm text-gray-500">
          <span>{article.author}</span>
          <span aria-hidden="true">・</span>
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span aria-hidden="true">・</span>
          <span>約{article.readingTimeMinutes}分で読めます</span>
        </div>
      </header>

      {/* Content */}
      <Content />

      {/* Related */}
      <nav aria-label="関連リンク" className="mt-12 pt-8 border-t border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
        <ul className="space-y-2">
          <li>
            <Link href="/chair-finder" className="text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
              椅子診断ツール →
            </Link>
          </li>
          <li>
            <Link href="/chairs" className="text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
              椅子の種類ガイド一覧 →
            </Link>
          </li>
          <li>
            <Link href="/articles" className="text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
              すべての記事を見る →
            </Link>
          </li>
        </ul>
      </nav>
    </article>
  );
}
