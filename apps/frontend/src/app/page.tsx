'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code, Zap, Globe, Database, Rocket } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [prompt, setPrompt] = useState('');

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI 코드 생성',
      description: '자연어로 설명하면 완전한 웹앱이 자동 생성됩니다',
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: '비주얼 에디터',
      description: '드래그 앤 드롭으로 UI를 직관적으로 디자인하세요',
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: '데이터베이스 자동 설정',
      description: 'ERD 디자인과 API가 자동으로 생성됩니다',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: '실시간 협업',
      description: '팀원들과 함께 실시간으로 작업하세요',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: '원클릭 배포',
      description: 'Vercel, Railway로 즉시 배포 가능합니다',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: '템플릿 마켓플레이스',
      description: '검증된 템플릿으로 빠르게 시작하세요',
    },
  ];

  const templates = [
    { name: 'E-commerce', description: '쇼핑몰', icon: '🛍️' },
    { name: 'SaaS Dashboard', description: 'SaaS 대시보드', icon: '📊' },
    { name: 'Blog/CMS', description: '블로그', icon: '📝' },
    { name: 'Landing Page', description: '랜딩 페이지', icon: '🚀' },
    { name: 'Admin Panel', description: '관리자 패널', icon: '⚙️' },
    { name: 'Social Network', description: '소셜 네트워크', icon: '👥' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Money Nocode Builder
            </h1>
          </div>
          <nav className="flex gap-6 items-center">
            <Link href="/templates" className="hover:text-primary-600 transition-colors">
              템플릿
            </Link>
            <Link href="/pricing" className="hover:text-primary-600 transition-colors">
              요금제
            </Link>
            <Link href="/docs" className="hover:text-primary-600 transition-colors">
              문서
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            >
              시작하기
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI로 웹앱을 만드세요
            <br />
            코딩 없이, 몇 분 안에
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            "쇼핑몰 만들어줘"라고 입력하면 풀스택 애플리케이션이 자동으로 생성됩니다
          </p>

          {/* Prompt Input */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="예: 사용자 인증과 결제 기능이 있는 온라인 쇼핑몰을 만들어줘"
                className="w-full px-6 py-4 pr-32 rounded-2xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none resize-none h-32 text-lg"
              />
              <button className="absolute bottom-4 right-4 px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                생성하기 ✨
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              AI가 프론트엔드, 백엔드, 데이터베이스, API를 모두 자동으로 생성합니다
            </p>
          </div>

          {/* Quick Templates */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {templates.map((template, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-primary-300"
              >
                <div className="text-3xl mb-2">{template.icon}</div>
                <div className="text-sm font-semibold text-gray-700">{template.description}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12">강력한 기능들</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-gray-100 hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-gradient-to-r from-primary-600 to-purple-600 rounded-3xl p-12 text-white"
        >
          <h3 className="text-4xl font-bold mb-4">지금 바로 시작하세요</h3>
          <p className="text-xl mb-8 opacity-90">
            무료로 시작하고, 필요할 때 업그레이드하세요
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all"
          >
            무료로 시작하기
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 Money Nocode Builder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
