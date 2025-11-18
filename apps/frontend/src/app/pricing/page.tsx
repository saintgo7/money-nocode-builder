'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: 0,
      period: '',
      description: '개인 프로젝트 시작하기',
      features: [
        '1개 프로젝트',
        'AI 생성 50회/월',
        '기본 템플릿',
        '서브도메인 (.moneybuilder.app)',
        '1GB 스토리지',
        '커뮤니티 지원',
      ],
      cta: '무료 시작',
      popular: false,
    },
    {
      name: 'Starter',
      price: 19,
      period: '/월',
      description: '프로페셔널 개발자용',
      features: [
        '3개 프로젝트',
        'AI 생성 500회/월',
        '모든 템플릿',
        '커스텀 도메인 1개',
        '5GB 스토리지',
        '이메일 지원',
        'API 접근',
      ],
      cta: 'Starter 시작',
      popular: false,
    },
    {
      name: 'Pro',
      price: 49,
      period: '/월',
      description: '팀 및 비즈니스용',
      features: [
        '10개 프로젝트',
        'AI 생성 무제한',
        '프리미엄 템플릿',
        '커스텀 도메인 무제한',
        '20GB 스토리지',
        'GitHub 연동',
        '팀 협업 (5명)',
        '우선 지원',
        '고급 분석',
      ],
      cta: 'Pro 시작',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 199,
      period: '/월',
      description: '대규모 조직용',
      features: [
        '무제한 프로젝트',
        'AI 생성 무제한',
        '화이트라벨',
        '전용 인프라',
        '무제한 스토리지',
        'SSO/SAML',
        '팀 협업 무제한',
        'SLA 보장',
        '전담 매니저',
        '온프레미스 옵션',
      ],
      cta: '영업팀 문의',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Money Nocode Builder
          </Link>
          <nav className="flex gap-6 items-center">
            <Link href="/pricing" className="text-gray-700 hover:text-primary-600">
              요금제
            </Link>
            <Link href="/templates" className="text-gray-700 hover:text-primary-600">
              템플릿
            </Link>
            <Link href="/login">
              <Button>로그인</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
          모든 규모에 맞는 요금제
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          무료로 시작하고, 필요할 때 업그레이드하세요
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className="text-gray-700 font-medium">월간 결제</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
          <span className="text-gray-700 font-medium">
            연간 결제 <span className="text-green-600 text-sm">(20% 할인)</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    인기
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">자주 묻는 질문</h2>
          <div className="space-y-6 text-left">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">결제 방법은 무엇인가요?</h3>
              <p className="text-gray-600">
                신용카드(Visa, MasterCard, AMEX), 토스페이먼츠, 카카오페이를 지원합니다.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">언제든지 플랜을 변경할 수 있나요?</h3>
              <p className="text-gray-600">
                네, 언제든지 업그레이드 또는 다운그레이드가 가능합니다. 일할 계산되어 청구됩니다.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">환불 정책은 어떻게 되나요?</h3>
              <p className="text-gray-600">
                14일 내 100% 환불을 보장합니다. 만족하지 못하시면 전액 환불해드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-xl mb-8 opacity-90">
            신용카드 없이 무료로 시작할 수 있습니다
          </p>
          <Link href="/signup">
            <Button variant="secondary" size="lg">
              무료로 시작하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
