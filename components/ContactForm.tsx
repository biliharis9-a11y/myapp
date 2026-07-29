"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 space-y-4 text-center">
        <p className="text-4xl" aria-hidden="true">✅</p>
        <h2 className="text-2xl font-bold text-green-800">お問い合わせを受け付けました</h2>
        <p className="text-gray-700 leading-relaxed">
          ご連絡いただきありがとうございます。内容を確認のうえ、通常3営業日以内にご返信いたします。
          （現在はデモ環境のため、実際の送信は行われていません。）
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", subject: "", message: "" });
          }}
          className="min-h-[44px] px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-800 font-medium"
        >
          新しいメッセージを送る
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="name" className="block font-semibold text-gray-800 mb-1">
          お名前 <span className="text-red-600" aria-label="必須">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          className="w-full min-h-[48px] px-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold text-gray-800 mb-1">
          メールアドレス <span className="text-red-600" aria-label="必須">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          className="w-full min-h-[48px] px-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block font-semibold text-gray-800 mb-1">
          お問い合わせ種別 <span className="text-red-600" aria-label="必須">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={form.subject}
          onChange={handleChange}
          className="w-full min-h-[48px] px-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 bg-white"
          aria-required="true"
        >
          <option value="">選択してください</option>
          <option value="content">記事内容への指摘・質問</option>
          <option value="product">商品・リンクに関するお問い合わせ</option>
          <option value="affiliate">アフィリエイト・広告に関するお問い合わせ</option>
          <option value="other">その他</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block font-semibold text-gray-800 mb-1">
          メッセージ <span className="text-red-600" aria-label="必須">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 resize-y"
          aria-required="true"
        />
      </div>

      <p className="text-xs text-gray-500 leading-relaxed">
        送信いただいた個人情報はお問い合わせ対応の目的にのみ使用し、第三者に提供しません。詳しくは
        <a
          href="/privacy"
          className="underline text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          プライバシーポリシー
        </a>
        をご覧ください。
      </p>

      <button
        type="submit"
        className="w-full sm:w-auto min-h-[52px] px-10 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl focus:outline-none focus:ring-2 focus:ring-green-800 transition-colors"
      >
        送信する
      </button>
    </form>
  );
}
