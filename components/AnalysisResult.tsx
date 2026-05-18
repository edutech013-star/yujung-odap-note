'use client';

import { AnalysisResult as AnalysisResultType } from '@/types';

interface Props {
  result: AnalysisResultType;
}

/** 분석 결과 및 생성 문제 표시 */
export default function AnalysisResult({ result }: Props) {
  return (
    <div className="flex flex-col gap-6">
      {/* 주제 & 개념 */}
      <section className="bg-white rounded-2xl shadow p-5 border-l-4 border-amber-400">
        <h2 className="text-xl font-extrabold text-amber-700 mb-2">📚 주제 & 핵심 개념</h2>
        <p className="font-bold text-gray-800 mb-2">주제: {result.topic}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {result.concepts.map((c, i) => (
            <span key={i} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              {c}
            </span>
          ))}
        </div>
        <div className="bg-amber-50 rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
          {result.conceptSummary}
        </div>
      </section>

      {/* 빈칸 뚫기 문제 */}
      <section className="bg-white rounded-2xl shadow p-5 border-l-4 border-green-400">
        <h2 className="text-xl font-extrabold text-green-700 mb-4">✏️ 빈칸 채우기 (10문제)</h2>
        <ol className="flex flex-col gap-4">
          {result.fillInBlanks.map((q, i) => (
            <li key={i} className="bg-green-50 rounded-xl p-4">
              <p className="font-bold text-gray-800 mb-2">
                {i + 1}. {q.question}
              </p>
              <details className="cursor-pointer">
                <summary className="text-sm text-green-600 font-medium">정답 확인</summary>
                <p className="mt-1 text-green-800 font-bold pl-2">{q.answer}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      {/* 유사 문제 */}
      <section className="bg-white rounded-2xl shadow p-5 border-l-4 border-blue-400">
        <h2 className="text-xl font-extrabold text-blue-700 mb-4">🎯 유사 문제</h2>
        <ol className="flex flex-col gap-5">
          {result.similarProblems.map((p, i) => (
            <li key={i} className="bg-blue-50 rounded-xl p-4">
              <p className="font-bold text-gray-800 mb-3">
                {i + 1}. {p.question}
              </p>
              {p.options && (
                <ul className="flex flex-col gap-1 mb-3 pl-2">
                  {p.options.map((opt, j) => (
                    <li key={j} className="text-gray-700 text-sm">
                      {String.fromCharCode(9312 + j)} {opt}
                    </li>
                  ))}
                </ul>
              )}
              <details className="cursor-pointer">
                <summary className="text-sm text-blue-600 font-medium">정답 & 해설 확인</summary>
                <div className="mt-2 pl-2">
                  <p className="text-blue-800 font-bold">정답: {p.answer}</p>
                  <p className="text-gray-600 text-sm mt-1">{p.explanation}</p>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
