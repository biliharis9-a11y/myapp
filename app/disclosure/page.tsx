import type { Metadata } from "next";
import { SITE_NAME, AFFILIATE_DISCLOSURE_FULL } from "@/data/constants";

export const metadata: Metadata = {
  title: `アフィリエイト開示 | ${SITE_NAME}`,
  description: "当サイトのアフィリエイト・広告掲載に関するポリシーを説明します。",
};

export default function DisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">アフィリエイト・広告開示</h1>

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h2 className="text-xl font-bold text-yellow-900 mb-3">広告掲載のご案内</h2>
          <p className="text-yellow-900">{AFFILIATE_DISCLOSURE_FULL}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">参加しているアフィリエイト・広告プログラム</h2>
          <ul className="space-y-4">
            <li className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">Amazon アソシエイト・プログラム</h3>
              <p className="text-sm">
                Amazon.co.jp が運営するアフィリエイト・プログラムに参加しています。
                当サイトのリンクを経由してAmazonで商品を購入された場合、
                購入金額の一定割合が当サイトに支払われます。
                Amazon および Amazon のロゴは Amazon.com, Inc. またはその関連会社の商標です。
              </p>
            </li>
            <li className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">楽天アフィリエイト</h3>
              <p className="text-sm">
                楽天グループ株式会社が運営する楽天アフィリエイトプログラムに参加しています。
                当サイトのリンクを経由して楽天市場で商品を購入された場合、
                購入金額の一定割合が当サイトに支払われることがあります。
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">編集の独立性について</h2>
          <p>
            広告収入・アフィリエイト手数料は、掲載する商品の選定・評価・順位付けに
            一切影響しません。読者の皆さまに最も役立つ情報を提供することが、
            当サイトの最優先事項です。
          </p>
          <p className="mt-3">
            比較テーブルや推薦においてアフィリエイトリンクのない商品を含めることもあります。
            手数料の高低によって商品を優遇・冷遇することはありません。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">価格・在庫に関する注意</h2>
          <p>
            当サイトに掲載している価格はすべて「参考価格帯」であり、実際の価格を保証するものではありません。
            価格・在庫状況は予告なく変更されることがあります。
            購入前に必ず各販売サイト（Amazon・楽天市場等）にて最新情報をご確認ください。
          </p>
        </section>

        <p className="text-sm text-gray-500">
          最終更新日：{new Date().getFullYear()}年{new Date().getMonth() + 1}月
        </p>
      </div>
    </div>
  );
}
