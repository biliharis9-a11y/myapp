import Link from "next/link";
import { MEDICAL_DISCLAIMER } from "@/data/constants";

export function ArticleLiftVsHighSeat() {
  return (
    <div className="prose-article space-y-8 text-gray-700 leading-relaxed">
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900">
        <strong>ご注意：</strong>{MEDICAL_DISCLAIMER}
      </div>

      <p>
        「立ち上がりが辛くなってきた」と感じたとき、多くの方が最初に検討するのが
        「ハイシートの肘付き椅子」か「電動リフトチェア」です。
        一見似た目的の椅子ですが、機能・価格・適した状況が大きく異なります。
        この記事では両者を正直に比較し、どちらを選ぶべきかの判断基準を示します。
      </p>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">それぞれの特徴を一言で</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-2">
              <Link href="/chairs/high-seat-armchair" className="text-green-700 underline">ハイシート肘付き椅子</Link>
            </h3>
            <p className="text-sm">
              座面を高くして立ち座りを楽にする「受動的な」サポート。電動機能なし。
              価格は手ごろで、デザインも豊富。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 mb-2">
              <Link href="/chairs/lift-recliner" className="text-green-700 underline">電動リフトチェア</Link>
            </h3>
            <p className="text-sm">
              座面が前傾・上昇して立ち上がりを「能動的に」助ける電動チェア。
              価格は高めだが、自立支援の効果は大きい。
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">比較表</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-green-50">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">項目</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">ハイシート椅子</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">リフトチェア</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["立ち上がり補助", "受動的（高い座面）", "能動的（電動昇降）"],
                ["価格帯", "¥5,000〜¥60,000", "¥60,000〜¥150,000"],
                ["電源", "不要", "必要（コンセント）"],
                ["リクライニング", "なし〜簡易", "フルリクライニング対応あり"],
                ["設置の手軽さ", "簡単", "スペース・電源要確認"],
                ["介護感", "少ない", "ややある（モデルによる）"],
                ["向いている方", "軽度の立ち座り困難", "中〜重度の立ち座り困難"],
              ].map(([item, high, lift]) => (
                <tr key={item} className="even:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 font-medium">{item}</td>
                  <td className="border border-gray-200 px-4 py-3">{high}</td>
                  <td className="border border-gray-200 px-4 py-3">{lift}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">どちらを選ぶべきか</h2>
        <h3 className="text-lg font-bold text-gray-900 mb-2">ハイシート椅子が向いている場合</h3>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>立ち上がりに少し時間がかかるが、まだ自力でできる</li>
          <li>予算を抑えたい、またはまずは試してみたい</li>
          <li>電源を使いたくない、またはコンセントが遠い</li>
          <li>リビングのインテリアに自然に溶け込むデザインを重視する</li>
        </ul>
        <h3 className="text-lg font-bold text-gray-900 mb-2">リフトチェアが向いている場合</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li>つかまり立ちや手押しがほぼ毎回必要</li>
          <li>膝・股関節の痛みが強く、立ち上がりが大きなストレスになっている</li>
          <li>介護者の負担を減らしたい</li>
          <li>昼寝や休息も椅子で取りたい（リクライニング機能）</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">「まずハイシートから」は正しい判断か？</h2>
        <p>
          「まずは安いハイシートを試して、ダメならリフトチェアを買い直せばいい」——
          この考え方は一見合理的ですが、買い替えコスト（処分・配送・再購入）を考えると、
          最初から適切なタイプを選ぶ方が結果的にコストを抑えられることが多いです。
        </p>
        <p className="mt-3">
          迷ったときは、<Link href="/chair-finder" className="text-green-700 underline">椅子診断ツール</Link>で
          客観的に状況を整理してみることをおすすめします。
        </p>
      </section>
    </div>
  );
}
