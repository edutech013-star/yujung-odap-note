import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '서유정 오답노트 🐹',
  description: '중학교 오답노트 - 문제 사진을 올리면 AI가 유사 문제를 만들어줍니다',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body style={{ backgroundColor: '#FFFFF0', margin: 0 }}>{children}</body>
    </html>
  );
}
