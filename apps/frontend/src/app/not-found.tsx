import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">페이지를 찾을 수 없습니다</h2>
          <p className="text-gray-600 text-lg">
            요청하신 페이지가 존재하지 않거나 이동되었습니다.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              홈으로
            </Button>
          </Link>
          <Link href="/templates">
            <Button variant="outline" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              템플릿 둘러보기
            </Button>
          </Link>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>문제가 계속되면 support@moneybuilder.app로 문의해주세요</p>
        </div>
      </div>
    </div>
  );
}
