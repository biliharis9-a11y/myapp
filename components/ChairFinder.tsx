"use client";

import { useState } from "react";
import Link from "next/link";
import { CHAIR_TYPES, type ChairTypeId } from "@/data/chairTypes";
import { MEDICAL_DISCLAIMER } from "@/data/constants";

interface QuizState {
  mobility: string;
  primaryNeed: string;
  budget: string;
  space: string;
}

interface Recommendation {
  chairTypeId: ChairTypeId;
  score: number;
  reasons: string[];
}

const QUESTIONS = {
  mobility: {
    label: "立ち座りの状況を教えてください",
    options: [
      { value: "independent", label: "ひとりで問題なく立ち座りできる" },
      { value: "mild", label: "少し辛いが、なんとかひとりでできる" },
      { value: "moderate", label: "つかまり立ちや手押しが必要なことが多い" },
      { value: "dependent", label: "ほとんど介助が必要" },
    ],
  },
  primaryNeed: {
    label: "椅子に最も求めることは何ですか？",
    options: [
      { value: "standup", label: "立ち上がりやすさ・自立支援" },
      { value: "back", label: "腰・背中への負担を減らしたい" },
      { value: "relax", label: "疲労回復・休息・昼寝" },
      { value: "transfer", label: "ベッドや車いすへの移乗補助" },
      { value: "everyday", label: "食事・テレビ・読書などの日常使い" },
    ],
  },
  budget: {
    label: "ご予算の目安を教えてください",
    options: [
      { value: "low", label: "〜¥15,000 程度" },
      { value: "mid", label: "¥15,000〜¥60,000 程度" },
      { value: "high", label: "¥60,000〜 でも良い椅子を選びたい" },
    ],
  },
  space: {
    label: "設置スペースの余裕はどのくらいありますか？",
    options: [
      { value: "compact", label: "コンパクトに収めたい（省スペース重視）" },
      { value: "medium", label: "ある程度の大きさは問題ない" },
      { value: "generous", label: "広さは気にしない" },
    ],
  },
};

function calcRecommendations(state: QuizState): Recommendation[] {
  const scores: Record<ChairTypeId, { score: number; reasons: string[] }> = {
    "lift-recliner": { score: 0, reasons: [] },
    "high-seat-armchair": { score: 0, reasons: [] },
    "ergonomic-back-support": { score: 0, reasons: [] },
    "transfer-mobility": { score: 0, reasons: [] },
    "zero-gravity-recliner": { score: 0, reasons: [] },
  };

  // Mobility
  if (state.mobility === "moderate" || state.mobility === "mild") {
    scores["lift-recliner"].score += 3;
    scores["lift-recliner"].reasons.push("立ち上がりが辛い方の自立をサポートします");
    scores["high-seat-armchair"].score += 2;
    scores["high-seat-armchair"].reasons.push("高い座面が立ち座りを楽にします");
  }
  if (state.mobility === "dependent") {
    scores["transfer-mobility"].score += 4;
    scores["transfer-mobility"].reasons.push("介助での移乗を安全・楽にする専用設計です");
    scores["lift-recliner"].score += 2;
    scores["lift-recliner"].reasons.push("介助の負担を軽減する昇降機能があります");
  }
  if (state.mobility === "independent") {
    scores["ergonomic-back-support"].score += 2;
    scores["high-seat-armchair"].score += 1;
    scores["zero-gravity-recliner"].score += 2;
  }

  // Primary need
  if (state.primaryNeed === "standup") {
    scores["lift-recliner"].score += 4;
    scores["lift-recliner"].reasons.push("最優先の立ち上がり補助に特化した設計です");
    scores["high-seat-armchair"].score += 2;
    scores["high-seat-armchair"].reasons.push("高い座面で自力立ち座りをサポートします");
  }
  if (state.primaryNeed === "back") {
    scores["ergonomic-back-support"].score += 5;
    scores["ergonomic-back-support"].reasons.push("ランバーサポートで腰椎の負担を大幅に軽減します");
    scores["zero-gravity-recliner"].score += 2;
    scores["zero-gravity-recliner"].reasons.push("脊椎への負荷を最小化するゼログラビティポジション");
  }
  if (state.primaryNeed === "relax") {
    scores["zero-gravity-recliner"].score += 5;
    scores["zero-gravity-recliner"].reasons.push("疲労回復に最適なゼログラビティポジションを実現します");
    scores["lift-recliner"].score += 2;
    scores["lift-recliner"].reasons.push("フルリクライニングで休息にも使えます");
  }
  if (state.primaryNeed === "transfer") {
    scores["transfer-mobility"].score += 6;
    scores["transfer-mobility"].reasons.push("移乗のために設計された専用チェアです");
  }
  if (state.primaryNeed === "everyday") {
    scores["high-seat-armchair"].score += 4;
    scores["high-seat-armchair"].reasons.push("日常生活のあらゆる場面で使いやすい汎用性があります");
    scores["ergonomic-back-support"].score += 2;
    scores["ergonomic-back-support"].reasons.push("長時間の使用でも疲れにくい設計です");
  }

  // Budget
  if (state.budget === "low") {
    scores["high-seat-armchair"].score += 2;
    scores["high-seat-armchair"].reasons.push("手頃な価格帯に優れた選択肢があります");
    scores["lift-recliner"].score -= 1;
    scores["zero-gravity-recliner"].score += 1;
  }
  if (state.budget === "high") {
    scores["lift-recliner"].score += 1;
    scores["transfer-mobility"].score += 1;
  }

  // Space
  if (state.space === "compact") {
    scores["high-seat-armchair"].score += 2;
    scores["high-seat-armchair"].reasons.push("コンパクトで省スペースなモデルが豊富です");
    scores["lift-recliner"].score -= 1;
    scores["zero-gravity-recliner"].score -= 1;
  }
  if (state.space === "generous") {
    scores["lift-recliner"].score += 1;
    scores["zero-gravity-recliner"].score += 1;
  }

  return (Object.entries(scores) as [ChairTypeId, { score: number; reasons: string[] }][])
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 3)
    .map(([id, data]) => ({
      chairTypeId: id,
      score: data.score,
      reasons: data.reasons,
    }));
}

type Step = 0 | 1 | 2 | 3;

export function ChairFinder() {
  const [step, setStep] = useState<Step | "result">(0);
  const [answers, setAnswers] = useState<QuizState>({
    mobility: "",
    primaryNeed: "",
    budget: "",
    space: "",
  });

  const stepKeys: (keyof QuizState)[] = ["mobility", "primaryNeed", "budget", "space"];
  const currentKey = step !== "result" ? stepKeys[step] : null;
  const currentQuestion = currentKey ? QUESTIONS[currentKey] : null;

  function select(value: string) {
    if (step === "result" || currentKey === null) return;
    const newAnswers = { ...answers, [currentKey]: value };
    setAnswers(newAnswers);
    if (step < 3) {
      setStep((step + 1) as Step);
    } else {
      setStep("result");
    }
  }

  function restart() {
    setStep(0);
    setAnswers({ mobility: "", primaryNeed: "", budget: "", space: "" });
  }

  const recommendations = step === "result" ? calcRecommendations(answers) : [];

  if (step === "result") {
    return (
      <div className="space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-green-800 mb-1">あなたにおすすめの椅子タイプ</h2>
          <p className="text-sm text-green-700">回答内容をもとに、最適な椅子タイプを順にご提案します。</p>
        </div>

        <p className="text-xs text-gray-500 bg-yellow-50 border border-yellow-200 rounded-lg p-3 leading-relaxed">
          {MEDICAL_DISCLAIMER}
        </p>

        <ol className="space-y-5">
          {recommendations.map((rec, idx) => {
            const chairType = CHAIR_TYPES.find((c) => c.id === rec.chairTypeId);
            if (!chairType) return null;
            return (
              <li key={rec.chairTypeId} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-green-100 text-green-800 font-bold flex items-center justify-center text-lg flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xl" aria-hidden="true">{chairType.icon}</span>
                      <h3 className="font-bold text-gray-900">{chairType.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{chairType.shortDescription}</p>
                    {rec.reasons.length > 0 && (
                      <ul className="space-y-1 mb-4">
                        {rec.reasons.map((r, i) => (
                          <li key={i} className="text-sm text-green-700 flex gap-2">
                            <span aria-hidden="true">✔</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href={`/chairs/${chairType.slug}`}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-800 transition-colors"
                    >
                      詳しいガイドを見る →
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <button
          onClick={restart}
          className="min-h-[44px] px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors font-medium text-sm"
        >
          もう一度診断する
        </button>
      </div>
    );
  }

  if (!currentQuestion) return null;
  const progressPct = ((step as number) / 4) * 100;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div>
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>質問 {(step as number) + 1} / 4</span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={(step as number) + 1} aria-valuemin={1} aria-valuemax={4}>
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${((step as number) + 1) * 25}%` }}
          />
        </div>
      </div>

      <fieldset>
        <legend className="text-xl font-bold text-gray-900 mb-5 leading-snug">
          {currentQuestion.label}
        </legend>
        <div className="space-y-3">
          {currentQuestion.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => select(opt.value)}
              className="w-full text-left min-h-[56px] px-5 py-4 bg-white border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 rounded-xl text-gray-800 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 leading-snug"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </fieldset>

      {step > 0 && (
        <button
          onClick={() => setStep(((step as number) - 1) as Step)}
          className="min-h-[44px] px-4 py-2 text-sm text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 rounded underline"
        >
          ← 前の質問に戻る
        </button>
      )}
    </div>
  );
}
