'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import HamsterButton from '@/components/HamsterButton';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResult from '@/components/AnalysisResult';
import { Subject, AnalysisResult as AnalysisResultType } from '@/types';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState(5);
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!image || !subject) {
      setError('과목을 선택하고 문제 사진을 업로드해주세요.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: image, subject, problemCount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '오류가 발생했습니다.');
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#FFFFF0' }}>
      {/* 헤더 */}
      <header className="bg-amber-400 shadow-md py-4 px-6 flex items-center gap-3">
        <span className="text-3xl">🐹</span>
        <div>
          <h1 className="text-2xl font-extrabold text-white drop-shadow">서유정 오답노트</h1>
          <p className="text-amber-100 text-sm">문제 사진을 올리면 AI가 유사 문제를 만들어줘요!</p>
        </div>
        <span className="ml-auto text-white text-sm font-medium opacity-80">20113 서유정</span>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-8">
        {/* 과목 선택 */}
        <section className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-extrabold text-amber-700 mb-4">1️⃣ 과목 선택</h2>
          <SubjectSelector selected={subject} onSelect={setSubject} />
        </section>

        {/* 문제 사진 업로드 */}
        <section className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-extrabold text-amber-700 mb-4">2️⃣ 문제 사진 업로드</h2>
          <ImageUploader image={image} onUpload={setImage} />
        </section>

        {/* 문제 개수 + 생성 버튼 */}
        <section className="bg-white rounded-2xl shadow p-6 flex flex-col items-center gap-4">
          <h2 className="text-lg font-extrabold text-amber-700 self-start">3️⃣ 문제 생성</h2>
          <ProblemCountSelector count={problemCount} onChange={setProblemCount} />
          <HamsterButton
            onClick={handleAnalyze}
            label="문제 생성!"
            disabled={!image || !subject}
            loading={loading}
            size="lg"
          />
          {loading && (
            <div className="flex flex-col items-center gap-2 text-amber-700">
              <div className="w-8 h-8 border-4 border-amber-400 border-t-amber-700 rounded-full" style={{ animation: 'spin 1s linear infinite' }} />
              <p className="text-sm font-medium">AI가 문제를 분석하고 있어요... 🐹</p>
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-300 rounded-xl px-4 py-3 text-red-700 text-sm font-medium w-full text-center">
              ⚠️ {error}
            </div>
          )}
        </section>

        {/* 결과 */}
        {result && <AnalysisResult result={result} />}
      </div>

      <footer className="text-center py-6 text-amber-400 text-xs">
        🐹 서유정 오답노트 · Powered by GPT-4o
      </footer>
    </main>
  );
}
