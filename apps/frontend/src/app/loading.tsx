import { Spinner } from '@/components/ui/Spinner';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="mt-4 text-gray-600">로딩 중...</p>
      </div>
    </div>
  );
}
