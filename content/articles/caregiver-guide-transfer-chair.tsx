import Link from "next/link";
import { MEDICAL_DISCLAIMER } from "@/data/constants";

export function ArticleCaregiverTransfer() {
  return (
    <div className="prose-article space-y-8 text-gray-700 leading-relaxed">
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900">
        <strong>ご注意：</strong>{MEDICAL_DISCLAIMER}
        移乗の方法は個人の身体状況によって異なります。初めて行う場合は、介護職員や理学療法士の指導を受けてください。
      </div>

      <p>
        在宅介護で最も身体的負担が大きい動作のひとつが「移乗」です。
        ベッドから椅子へ、椅子から車いすへ——この短い距離の移動が、
        介護者の腰痛の大きな原因になっています。
        適切な移乗チェアの選択と、正しい移乗テクニックの組み合わせで、
        介護者・要介護者双方の負担を大幅に減らすことができます。
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">移乗チェアに必要な機能</h2>
        <p className="mb-4">
          <Link href="/chairs/transfer-mobility" className="text-green-700 underline">移乗・介助補助チェア</Link>
          は、一般の椅子とは異なる機能を備えています。購入前に以下の機能を確認しましょう。
        </p>
        <ul className="space-y-3">
          {[
            {
              title: "着脱式アームレスト",
              body: "横方向からの移乗を可能にします。アームレストが固定されていると、ベッドから椅子への横移乗が極めて困難になります。",
            },
            {
              title: "回転座面",
              body: "360度回転する座面があると、椅子を動かさずに向きを変えられます。特に狭いスペースでの移乗に有効です。",
            },
            {
              title: "ブレーキ付きキャスター",
              body: "移乗中に椅子が動くと転倒リスクが高まります。確実にロックできるブレーキ機構は必須です。",
            },
            {
              title: "適切な座面高",
              body: "移乗先（ベッド・車いす）と同程度の座面高であることが、安全な移乗の前提条件です。",
            },
          ].map((item) => (
            <li key={item.title} className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">安全な移乗の基本ステップ</h2>
        <ol className="space-y-4">
          {[
            "移乗先の椅子のブレーキを確実にロックし、アームレストを外す（必要な場合）。",
            "要介護者の足を床にしっかりつけ、腰の位置を椅子の端に近づける。",
            "介護者は足を肩幅に開き、膝を曲げて腰を落とした姿勢をとる（腰を丸めない）。",
            "要介護者の腰やベルト部分を支え、声をかけてタイミングを合わせる。",
            "「せーの」でゆっくりと移乗。急がず、要介護者のペースに合わせる。",
            "着座後にアームレストを戻し、安定していることを確認する。",
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-green-100 text-green-800 font-bold flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">介護者の腰痛を防ぐために</h2>
        <p>
          移乗介助による腰痛は、介護者の健康を損なうだけでなく、在宅介護の継続そのものを
          困難にする深刻な問題です。以下の点を意識してください。
        </p>
        <ul className="list-disc pl-6 mt-3 space-y-2">
          <li>腰を曲げて持ち上げない。膝を曲げて体全体で支える。</li>
          <li>「力任せ」に動かさない。要介護者の残存能力を活用する。</li>
          <li>スライディングボードや移乗シートなどの補助具を積極的に使う。</li>
          <li>1人での移乗が難しいと感じたら、無理をせず専門家に相談する。</li>
        </ul>
      </section>

      <section className="bg-green-50 border border-green-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-green-800 mb-3">移乗チェアの詳細ガイド</h2>
        <p className="mb-4">
          代表的な移乗チェアのスペック比較・メリット・デメリットは、専用ガイドページで詳しく解説しています。
        </p>
        <Link
          href="/chairs/transfer-mobility"
          className="inline-flex items-center min-h-[44px] px-6 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-800"
        >
          移乗・介助補助チェアのガイドを見る →
        </Link>
      </section>
    </div>
  );
}
