'use client';

import { useState } from 'react';
import { Search, Star, Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: '전체' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'saas', name: 'SaaS' },
    { id: 'blog', name: 'Blog/CMS' },
    { id: 'landing', name: 'Landing Page' },
    { id: 'admin', name: 'Admin Panel' },
    { id: 'social', name: 'Social' },
  ];

  const templates = [
    {
      id: '1',
      name: 'Modern E-commerce Store',
      description: '완전한 온라인 쇼핑몰 - 장바구니, 결제, 관리자 대시보드',
      category: 'ecommerce',
      price: 0,
      image: '🛍️',
      downloads: 1234,
      rating: 4.8,
      featured: true,
      author: 'Money Builder Team',
    },
    {
      id: '2',
      name: 'SaaS Dashboard Pro',
      description: '분석, 차트, 구독 관리를 포함한 완전한 SaaS 플랫폼',
      category: 'saas',
      price: 29,
      image: '📊',
      downloads: 856,
      rating: 4.9,
      featured: true,
      author: 'Money Builder Team',
    },
    {
      id: '3',
      name: 'Blog & Portfolio',
      description: 'SEO 최적화된 블로그와 포트폴리오 사이트',
      category: 'blog',
      price: 0,
      image: '📝',
      downloads: 2103,
      rating: 4.7,
      featured: false,
      author: 'Money Builder Team',
    },
    {
      id: '4',
      name: 'Startup Landing Page',
      description: '전환율이 높은 스타트업 랜딩 페이지',
      category: 'landing',
      price: 19,
      image: '🚀',
      downloads: 1567,
      rating: 4.8,
      featured: true,
      author: 'Design Studio',
    },
    {
      id: '5',
      name: 'Admin Dashboard',
      description: '데이터 테이블, 차트, CRUD를 포함한 관리자 패널',
      category: 'admin',
      price: 39,
      image: '⚙️',
      downloads: 934,
      rating: 4.6,
      featured: false,
      author: 'Dev Team',
    },
    {
      id: '6',
      name: 'Social Network',
      description: '프로필, 게시물, 메시징이 있는 소셜 네트워크',
      category: 'social',
      price: 49,
      image: '👥',
      downloads: 623,
      rating: 4.9,
      featured: false,
      author: 'Social Dev',
    },
  ];

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory =
      selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch =
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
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
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">템플릿 마켓플레이스</h1>
          <p className="text-xl opacity-90 mb-8">
            검증된 템플릿으로 빠르게 시작하세요
          </p>

          {/* Search */}
          <div className="max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="템플릿 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 sticky top-6">
              <h3 className="font-semibold mb-4">카테고리</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 text-primary-700 font-medium'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t">
                <h3 className="font-semibold mb-4">가격</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">무료</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">유료</span>
                  </label>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <h3 className="font-semibold mb-4">평점</h3>
                <div className="space-y-2">
                  {[5, 4, 3].map((rating) => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="text-sm ml-1">이상</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Templates Grid */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {filteredTemplates.length}개의 템플릿
              </p>
              <select className="px-4 py-2 border rounded-lg">
                <option>인기순</option>
                <option>최신순</option>
                <option>다운로드순</option>
                <option>평점순</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="group cursor-pointer" hover>
                  {template.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      추천
                    </div>
                  )}

                  <div className="text-6xl text-center mb-4 group-hover:scale-110 transition-transform">
                    {template.image}
                  </div>

                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                    {template.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {template.description}
                  </p>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {template.downloads}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {template.rating}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <p className="text-xs text-gray-500">{template.author}</p>
                      <p className="font-semibold">
                        {template.price === 0 ? '무료' : `$${template.price}`}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm">
                        사용하기
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
