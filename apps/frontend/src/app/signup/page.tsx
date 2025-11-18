'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { register } = useAuth();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('비밀번호가 일치하지 않습니다');
      return;
    }

    setIsLoading(true);

    try {
      await register(formData.email, formData.password, formData.name);
      toast.success('회원가입 성공! 환영합니다 🎉');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || '회원가입에 실패했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-3xl font-bold text-primary-600">
            <Sparkles className="w-8 h-8" />
            Money Nocode Builder
          </Link>
          <p className="text-gray-600 mt-2">무료로 시작하세요</p>
        </div>

        {/* Signup Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-2xl font-bold mb-6">회원가입</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              label="이름"
              placeholder="홍길동"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              type="email"
              label="이메일"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input
              type="password"
              label="비밀번호"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              helperText="최소 8자 이상"
              required
            />

            <Input
              type="password"
              label="비밀번호 확인"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" className="mt-1 rounded" required />
              <span>
                <Link href="/terms" className="text-primary-600 hover:underline">이용약관</Link>과{' '}
                <Link href="/privacy" className="text-primary-600 hover:underline">개인정보처리방침</Link>에 동의합니다
              </span>
            </label>

            <Button type="submit" className="w-full" isLoading={isLoading}>
              회원가입
            </Button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            이미 계정이 있으신가요?{' '}
            <Link href="/login" className="text-primary-600 font-semibold hover:underline">
              로그인
            </Link>
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center text-sm text-gray-600">
          <div>
            <div className="text-2xl mb-1">✨</div>
            <div>AI 코드 생성</div>
          </div>
          <div>
            <div className="text-2xl mb-1">🎨</div>
            <div>비주얼 에디터</div>
          </div>
          <div>
            <div className="text-2xl mb-1">🚀</div>
            <div>원클릭 배포</div>
          </div>
        </div>
      </div>
    </div>
  );
}
