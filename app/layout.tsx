import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RewardClick | 초고속 수익화 광고 플랫폼',
  description: '엄청난 부장이 쾌속으로 세팅한 RewardClick 기본 구조',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
