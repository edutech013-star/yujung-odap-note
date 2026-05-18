'use client';

interface HamsterButtonProps {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const sizeMap = {
  sm: { w: 80, h: 72 },
  md: { w: 110, h: 95 },
  lg: { w: 140, h: 120 },
};

/** 햄스터 얼굴 모양 버튼 */
export default function HamsterButton({ onClick, label, disabled, size = 'md', loading }: HamsterButtonProps) {
  const { w, h } = sizeMap[size];

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="hamster-btn flex-col gap-1 select-none disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ width: w, height: h, marginTop: 20 }}
    >
      <span className="ear-left" />
      <span className="ear-right" />
      <span className="eye-left" />
      <span className="eye-right" />
      <span className="nose" />
      <span className="cheek-left" />
      <span className="cheek-right" />
      <span
        className="relative z-10 font-bold text-white drop-shadow"
        style={{ fontSize: size === 'lg' ? 15 : size === 'md' ? 13 : 11, marginTop: 18, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
      >
        {loading ? '⏳' : label}
      </span>
    </button>
  );
}
