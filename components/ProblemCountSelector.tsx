'use client';

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

const counts = [3, 5, 10];

/** 생성할 문제 개수 선택 (햄스터 버튼 스타일) */
export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="font-bold text-amber-800 text-sm">문제 개수 선택</p>
      <div className="flex gap-4">
        {counts.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className="hamster-btn relative select-none"
            style={{
              width: 70,
              height: 62,
              marginTop: 18,
              background: count === c ? '#C8860A' : '#E8A020',
              outline: count === c ? '3px solid #6B3F00' : 'none',
            }}
          >
            <span className="ear-left" style={{ width: 16, height: 14, top: -13 }} />
            <span className="ear-right" style={{ width: 16, height: 14, top: -13 }} />
            <span className="eye-left" style={{ width: 6, height: 6 }} />
            <span className="eye-right" style={{ width: 6, height: 6 }} />
            <span className="nose" style={{ width: 6, height: 4 }} />
            <span className="cheek-left" style={{ width: 12, height: 8 }} />
            <span className="cheek-right" style={{ width: 12, height: 8 }} />
            <span
              className="relative z-10 font-extrabold text-white"
              style={{ fontSize: 18, marginTop: 16, textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}
            >
              {c}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
