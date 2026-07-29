import type { Metadata } from "next";
import { SITE_NAME } from "@/data/constants";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `お問い合わせ | ${SITE_NAME}`,
  description: `${SITE_NAME}へのお問い合わせフォームです。記事内容のご指摘、掲載に関するご質問などをお送りください。`,
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">お問い合わせ</h1>
      <p className="text-gray-600 leading-relaxed mb-8">
        記事内容のご指摘、掲載に関するご質問、その他のお問い合わせは下記フォームよりお送りください。
        通常3営業日以内にご返信いたします。
      </p>
      <ContactForm />
    </div>
  );
}
