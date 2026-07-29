import Link from "next/link";
import { MEDICAL_DISCLAIMER } from "@/data/constants";

export function ArticleHowToChoose() {
  return (
    <div className="prose-article space-y-8 text-gray-700 leading-relaxed">
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900">
        <strong>ご注意：</strong>{MEDICAL_DISCLAIMER}
      </div>

      <p>
        「親の椅子が古くなってきた」「立ち座りが辛そうになってきた」——
        そんなタイミングで椅子を買い替えようとすると、意外と「何を基準に選べばいいのか」がわからないものです。
        この記事では、高齢者向けの椅子選びで確認すべき7つのポイントを、わかりやすく整理します。
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. 座面の高さを測る</h2>
        <p>
          最も重要なポイントが座面の高さです。座ったとき、足裏が床にしっかり着き、膝が約90度になる高さが理想です。
          一般的なソファは座面高が35〜40cmと低く、高齢者が立ち上がる際に大きな負担になります。
          シニア向けには<strong>42〜50cm</strong>程度が目安です。
        </p>
        <p className="mt-3">
          測定方法は簡単です。壁に背中をつけて立ち、床から膝の裏側（膝窩）までの高さを測ってください。
          その数値がほぼ理想の座面高になります。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. 肘掛けの有無と形状を確認する</h2>
        <p>
          肘掛けは、立ち上がりの「支え」として非常に重要です。体重をかけて押してもぐらつかない、
          しっかりした素材・構造のものを選びましょう。肘掛けの高さは、座ったときに肘が自然な位置にくるものが理想です。
        </p>
        <p className="mt-3">
          移乗が必要な場合は、<Link href="/chairs/transfer-mobility" className="text-green-700 underline">着脱式アームレスト付きの移乗チェア</Link>を検討してください。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. 背もたれの高さと形状</h2>
        <p>
          腰から首まで全体を支えるハイバックタイプが、長時間の使用には適しています。
          腰痛が気になる方は、<Link href="/chairs/ergonomic-back-support" className="text-green-700 underline">ランバーサポート付きの腰痛対策チェア</Link>を検討しましょう。
          背もたれが垂直すぎると腰への負担が大きくなるため、わずかに後傾した設計が望まれます。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">4. 耐荷重を確認する</h2>
        <p>
          椅子の耐荷重は、本人の体重＋10kg以上の余裕があるものを選びましょう。
          日本の家庭向け椅子は耐荷重80〜100kgが標準ですが、体格の大きな方や、
          介護者が体重をかけて介助する場合はより高い耐荷重が必要です。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">5. 座面の奥行き（深さ）をチェック</h2>
        <p>
          座面が深すぎると、背もたれに寄りかかったときに足が床から浮いてしまいます。
          浅すぎると太ももが十分に支えられず、長時間の使用で疲れやすくなります。
          座ったとき、膝裏と座面の前端の間に拳1つ分（約5cm）の余裕があるのが目安です。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">6. 設置スペースと動線を確認する</h2>
        <p>
          特にリクライニング機能付きの椅子は、最大リクライニング時の奥行きが通常の1.3〜2倍になります。
          壁から離して設置する必要があるか、コンセントの位置は問題ないか、
          実際に置く場所でメジャーやテープを使って確認しましょう。
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">7. 「今」だけでなく「これから」を考える</h2>
        <p>
          椅子は長く使うものです。現在の状態だけでなく、半年・1年後の身体機能の変化も見据えて選びましょう。
          「今はなんとか立てるが、将来的に補助が必要になりそう」という場合は、
          <Link href="/chairs/lift-recliner" className="text-green-700 underline">立ち上がり補助リフトチェア</Link>を
          早めに検討することで、自立した生活をより長く続けることができます。
        </p>
      </section>

      <section className="bg-green-50 border border-green-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-green-800 mb-3">迷ったら椅子診断ツールを使ってください</h2>
        <p className="mb-4">
          状況に合わせて最適な椅子タイプを提案する無料診断ツールを用意しています。
          4つの質問に答えるだけで結果がわかります。
        </p>
        <Link
          href="/chair-finder"
          className="inline-flex items-center min-h-[44px] px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-800"
        >
          椅子診断ツールを使う →
        </Link>
      </section>
    </div>
  );
}
