'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const subjects: { name: Subject; emoji: string; color: string; border: string }[] = [
  { name: '국어', emoji: '📖', color: 'bg-red-100 hover:bg-red-200', border: 'border-red-400' },
  { name: '영어', emoji: '🌍', color: 'bg-blue-100 hover:bg-blue-200', border: 'border-blue-400' },
  { name: '수학', emoji: '📐', color: 'bg-green-100 hover:bg-green-200', border: 'border-green-400' },
  { name: '과학', emoji: '🔬', color: 'bg-orange-100 hover:bg-orange-200', border: 'border-orange-400' },
  { name: '역사', emoji: '🏛️', color: 'bg-purple-100 hover:bg-purple-200', border: 'border-purple-400' },
];

/** 과목 선택 버튼 그룹 */
export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {subjects.map((s) => (
        <button
          key={s.name}
          onClick={() => onSelect(s.name)}
          className={`
            flex flex-col items-center px-5 py-3 rounded-2xl border-2 font-bold transition-all
            ${s.color} ${s.border}
            ${selected === s.name ? 'scale-110 shadow-lg ring-2 ring-offset-1 ring-amber-400' : 'opacity-80'}
          `}
        >
          <span className="text-2xl">{s.emoji}</span>
          <span className="text-sm mt-1">{s.name}</span>
        </button>
      ))}
    </div>
  );
}
