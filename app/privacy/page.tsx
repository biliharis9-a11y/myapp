import type { Metadata } from "next";
import { SITE_NAME } from "@/data/constants";

export const metadata: Metadata = {
  title: `プライバシーポリシー | ${SITE_NAME}`,
  description: `${SITE_NAME}のプライバシーポリシーです。個人情報の取り扱いについて説明します。`,
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">プライバシーポリシー</h1>
      <div className="space-y-8 text-gray-700 leading-relaxed">
        <p>
          {SITE_NAME}（以下「当サイト」）は、ユーザーの個人情報の保護を重要な責務と考えています。
          本ポリシーは、当サイトが収集する情報とその取り扱いについて説明するものです。
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">1. 収集する情報</h2>
          <p>当サイトは、以下の情報を収集することがあります。</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>お問い合わせフォームに入力された氏名・メールアドレス・メッセージ内容</li>
            <li>アクセス解析のための匿名化された利用データ（ページビュー、参照元など）</li>
            <li>Cookie（クッキー）によるブラウザ識別情報</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">2. 情報の利用目的</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>お問い合わせへの対応</li>
            <li>サイトの改善・コンテンツの最適化</li>
            <li>不正アクセス等のセキュリティ対策</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Cookieについて</h2>
          <p>
            当サイトは、アクセス解析およびアフィリエイトトラッキングのためにCookieを使用することがあります。
            Cookieの利用を拒否したい場合は、ブラウザの設定からCookieを無効にできます。
            ただし、一部の機能が正しく動作しなくなる場合があります。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">4. 第三者への提供</h2>
          <p>
            当サイトは、法令に基づく場合を除き、ユーザーの個人情報を第三者に提供しません。
            アクセス解析ツール（Google Analytics等）やアフィリエイトプログラム（Amazon・楽天等）は、
            それぞれ独自のプライバシーポリシーに基づきデータを取り扱います。
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">5. お問い合わせ</h2>
          <p>
            本ポリシーに関するお問い合わせは、
            <a href="/contact" className="text-green-700 underline hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
              お問い合わせページ
            </a>
            よりご連絡ください。
          </p>
        </section>

        <p className="text-sm text-gray-500">
          制定日：2025年1月1日<br />
          最終更新日：{new Date().getFullYear()}年{new Date().getMonth() + 1}月
        </p>
      </div>
    </div>
  );
}
