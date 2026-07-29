import type { Metadata } from "next";
import { SITE_NAME } from "@/data/constants";

export const metadata: Metadata = {
  title: `利用規約 | ${SITE_NAME}`,
  description: `${SITE_NAME}の利用規約です。サイトのご利用条件について説明します。`,
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">利用規約</h1>
      <div className="space-y-8 text-gray-700 leading-relaxed">
        <p>
          本利用規約（以下「本規約」）は、{SITE_NAME}（以下「当サイト」）の利用条件を定めるものです。
          当サイトをご利用いただくことで、本規約に同意したものとみなします。
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">1. 免責事項</h2>
          <p>
            当サイトに掲載されている情報は、一般的な参考情報であり、医療・介護・リハビリ等の
            専門的なアドバイスに代わるものではありません。身体の機能や疾患に関するご判断は、
            必ず医師・理学療法士・作業療法士等の専門家にご相談ください。
          </p>
          <p className="mt-3">
            当サイトは、掲載情報の正確性・完全性・最新性について保証するものではありません。
            商品の仕様・価格・在庫状況は予告なく変更されることがあります。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">2. 外部リンク</h2>
          <p>
            当サイトには、Amazon・楽天市場等の外部サイトへのリンクが含まれています。
            外部サイトの内容・サービスについて、当サイトは一切の責任を負いません。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">3. 著作権</h2>
          <p>
            当サイトに掲載されている文章・画像・デザイン等の著作権は、当サイトまたは正当な権利者に帰属します。
            無断での転載・複製・改変を禁止します。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">4. 規約の変更</h2>
          <p>
            当サイトは、必要に応じて本規約を変更することがあります。
            変更後の規約は、当サイトに掲載した時点から効力を生じるものとします。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">5. 準拠法</h2>
          <p>本規約は日本法に準拠し、解釈されるものとします。</p>
        </section>

        <p className="text-sm text-gray-500">
          制定日：2025年1月1日<br />
          最終更新日：{new Date().getFullYear()}年{new Date().getMonth() + 1}月
        </p>
      </div>
    </div>
  );
}
