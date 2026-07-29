import type { Metadata } from "next";
import { ChairFinder } from "@/components/ChairFinder";
import { SITE_NAME } from "@/data/constants";

export const metadata: Metadata = {
  title: `椅子診断ツール | ${SITE_NAME}`,
  description:
    "4つの質問に答えるだけで、あなたの体の状態・目的・予算に合った椅子タイプを無料で診断します。立ち上がり補助、腰痛対策、疲労回復、介助補助など目的別にご提案。",
};

export default function ChairFinderPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-800 mb-3">椅子診断ツール</h1>
        <p className="text-gray-700 leading-relaxed">
          いくつかの質問に答えていただくと、あなたの体の状態・目的・ご予算に合った椅子タイプを
          順にご提案します。登録不要・無料でお使いいただけます。
        </p>
        <p className="mt-3 text-sm text-gray-500">
          ※ 診断結果はあくまで参考情報です。購入前に実物をご確認いただくことをおすすめします。
          身体機能に関するお悩みは、かかりつけ医や理学療法士・作業療法士にもご相談ください。
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <ChairFinder />
      </div>

      {/* Educational content (Google Ads compliance: original value beyond the tool) */}
      <section className="mt-12 space-y-6" aria-label="椅子選びの基礎知識">
        <h2 className="text-2xl font-bold text-gray-900">診断ツールの使い方・椅子選びの考え方</h2>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-blue-900 leading-relaxed">
          <h3 className="font-bold mb-2">どの質問から答えればいい？</h3>
          <p>
            まず最初に「立ち座りの状況」を選んでください。この質問が椅子タイプの絞り込みに最も影響します。
            次の「一番の目的」では、日常生活で椅子に最も求めることをひとつ選んでください。
            迷ったときは「とりあえず一番困っていること」を選ぶのがコツです。
          </p>
        </div>

        <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed space-y-4">
          <h3 className="text-lg font-bold text-gray-900">椅子選びで最初に確認すること</h3>
          <p>
            椅子を選ぶ際に多くの方が見落としがちなのが「座面の高さ」です。
            座ったとき、足裏が床にしっかり着き、膝が90度になる高さが理想です。
            座面が低すぎると立ち上がりが辛くなり、高すぎると足が宙に浮いて疲れやすくなります。
          </p>
          <p>
            次に重要なのが「耐荷重」です。特に電動リフトチェアや移乗チェアは、
            体重より余裕を持った耐荷重（体重＋10kg以上を目安）のモデルを選ぶことで、
            長期的な安全性と耐久性が高まります。
          </p>
          <p>
            設置スペースの確認も必ず行ってください。リクライニング機能付きの椅子は、
            最大リクライニング時の奥行きが通常の1.3〜1.8倍になることがあります。
            実際に置く場所で、テープやひもを使ってサイズ感を確認してみましょう。
          </p>
        </div>
      </section>
    </div>
  );
}
