import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Money Nocode Builder - AI로 웹앱 만들기',
  description: '자연어 프롬프트로 완전한 웹 애플리케이션을 생성하는 AI 기반 노코드 플랫폼',
  keywords: ['nocode', 'AI', '웹앱 빌더', '노코드', '자동 코드 생성'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
