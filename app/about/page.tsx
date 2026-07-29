import type { Metadata } from "next";
import { SITE_NAME, SITE_AUTHOR } from "@/data/constants";

export const metadata: Metadata = {
  title: `このサイトについて | ${SITE_NAME}`,
  description: `${SITE_NAME}の運営者情報、サイトの目的、編集方針についてご説明します。`,
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">このサイトについて</h1>

      <div className="space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">サイトの目的</h2>
          <p>
            「いすえらび.jp」は、日本の高齢者とそのご家族・介護者の方が、体の状態や目的に合った椅子を
            安心して選べるよう、わかりやすい情報を提供することを目的として運営しています。
          </p>
          <p className="mt-4">
            椅子は日常生活の質（QOL）に大きく影響する家具です。しかし「どんな機能が必要か」
            「何を基準に選べばいいか」を解説したわかりやすい日本語の情報は、まだ十分ではありません。
            当サイトはその情報格差を埋めることを使命としています。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">運営者について</h2>
          <p>
            当サイトは、<strong>{SITE_AUTHOR}</strong>が運営しています。編集部では、
            高齢者福祉・介護用品・リハビリテーションに関心を持つライター・リサーチャーが
            協力してコンテンツを制作しています。
          </p>
          <p className="mt-4">
            当サイトの情報は、製品カタログの転記ではなく、市場調査・専門文献の参照・
            実際の利用者の声をもとにした独自の執筆によって作成されています。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">編集方針</h2>
          <ul className="space-y-3">
            {[
              "商品リンクを除いても役立つ情報を提供することを最優先します。",
              "アフィリエイト収入は編集・評価の独立性に影響しません。",
              "医療的なアドバイスは提供しません。専門家への相談を常に推奨します。",
              "価格・在庫は変動するため、最新情報は販売店でご確認いただくよう案内します。",
              "読みやすさとアクセシビリティを高齢読者向けに最適化しています。",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1" aria-hidden="true">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">免責事項</h2>
          <p>
            当サイトに掲載している情報は、一般的な参考情報です。掲載内容の正確性には
            最善を尽くしていますが、商品仕様・価格・在庫状況などは予告なく変更されることがあります。
            最終的な購入判断はご自身の責任においてお願いします。
          </p>
          <p className="mt-4">
            また、身体の機能に関するお悩みや疾患をお持ちの方は、
            かかりつけ医・理学療法士・作業療法士など専門家にご相談ください。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">お問い合わせ</h2>
          <p>
            記事内容の誤りのご指摘、ご質問、掲載に関するお問い合わせは、
            <a href="/contact" className="text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
              お問い合わせページ
            </a>
            よりお気軽にどうぞ。
          </p>
        </section>
      </div>
    </div>
  );
}
