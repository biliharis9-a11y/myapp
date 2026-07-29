import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="text-6xl" aria-hidden="true">🪑</p>
      <h1 className="text-3xl font-bold text-gray-900">ページが見つかりません</h1>
      <p className="text-gray-600 leading-relaxed">
        お探しのページは移動または削除された可能性があります。
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-800"
        >
          ホームに戻る
        </Link>
        <Link
          href="/chair-finder"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 border-2 border-green-600 text-green-700 font-bold rounded-xl hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          椅子診断ツールへ
        </Link>
      </div>
    </div>
  );
}
