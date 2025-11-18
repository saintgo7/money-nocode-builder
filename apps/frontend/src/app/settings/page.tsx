'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import {
  User,
  Mail,
  Lock,
  CreditCard,
  Bell,
  Shield,
  Trash2,
  Save,
  LogOut,
} from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', name: '프로필', icon: User },
    { id: 'security', name: '보안', icon: Shield },
    { id: 'billing', name: '결제', icon: CreditCard },
    { id: 'notifications', name: '알림', icon: Bell },
  ];

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = () => {
    toast.success('프로필이 저장되었습니다');
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('새 비밀번호가 일치하지 않습니다');
      return;
    }
    toast.success('비밀번호가 변경되었습니다');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleDeleteAccount = () => {
    if (confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      toast.success('계정 삭제가 요청되었습니다');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-primary-600">
            Money Nocode Builder
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost">← 대시보드</Button>
            </Link>
            <Button variant="outline" onClick={logout} className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              로그아웃
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">설정</h1>

          <div className="flex gap-8">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0">
              <Card className="p-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.name}
                    </button>
                  );
                })}
              </Card>
            </aside>

            {/* Content */}
            <div className="flex-1">
              {activeTab === 'profile' && (
                <Card>
                  <h2 className="text-2xl font-bold mb-6">프로필 정보</h2>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {user?.name?.charAt(0) || user?.email.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{user?.name || '사용자'}</h3>
                        <p className="text-gray-600">{user?.email}</p>
                        <p className="text-sm text-primary-600 font-medium mt-1">
                          {user?.tier} 플랜
                        </p>
                      </div>
                    </div>

                    <Input
                      label="이름"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      placeholder="홍길동"
                    />

                    <Input
                      label="이메일"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      placeholder="your@email.com"
                      helperText="이메일 변경 시 인증이 필요합니다"
                    />

                    <Button onClick={handleSaveProfile} className="flex items-center gap-2">
                      <Save className="w-4 h-4" />
                      변경사항 저장
                    </Button>
                  </div>
                </Card>
              )}

              {activeTab === 'security' && (
                <Card>
                  <h2 className="text-2xl font-bold mb-6">보안 설정</h2>

                  <div className="space-y-6">
                    <div className="border-b pb-6">
                      <h3 className="font-semibold mb-4">비밀번호 변경</h3>
                      <div className="space-y-4">
                        <Input
                          label="현재 비밀번호"
                          type="password"
                          value={passwordData.currentPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, currentPassword: e.target.value })
                          }
                        />
                        <Input
                          label="새 비밀번호"
                          type="password"
                          value={passwordData.newPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, newPassword: e.target.value })
                          }
                        />
                        <Input
                          label="새 비밀번호 확인"
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                          }
                        />
                        <Button
                          onClick={handleChangePassword}
                          className="flex items-center gap-2"
                        >
                          <Lock className="w-4 h-4" />
                          비밀번호 변경
                        </Button>
                      </div>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="font-semibold mb-2">2단계 인증</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        계정 보안을 강화하기 위해 2단계 인증을 활성화하세요
                      </p>
                      <Button variant="outline">2단계 인증 설정</Button>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                      <h3 className="font-semibold text-red-900 mb-2">계정 삭제</h3>
                      <p className="text-red-800 text-sm mb-4">
                        계정을 삭제하면 모든 프로젝트와 데이터가 영구적으로 삭제됩니다. 이
                        작업은 되돌릴 수 없습니다.
                      </p>
                      <Button
                        variant="danger"
                        onClick={handleDeleteAccount}
                        className="flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        계정 삭제
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {activeTab === 'billing' && (
                <Card>
                  <h2 className="text-2xl font-bold mb-6">결제 정보</h2>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-sm opacity-90 mb-1">현재 플랜</p>
                          <h3 className="text-2xl font-bold">{user?.tier}</h3>
                        </div>
                        <CreditCard className="w-8 h-8 opacity-80" />
                      </div>
                      <p className="text-sm opacity-90 mb-4">
                        다음 결제일: 2024년 2월 1일
                      </p>
                      <Link href="/pricing">
                        <Button variant="secondary" size="sm">
                          플랜 변경
                        </Button>
                      </Link>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">결제 수단</h3>
                      <div className="border rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center">
                            💳
                          </div>
                          <div>
                            <p className="font-medium">•••• •••• •••• 4242</p>
                            <p className="text-sm text-gray-600">만료: 12/25</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          변경
                        </Button>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">결제 내역</h3>
                      <div className="space-y-2">
                        {[
                          { date: '2024.01.01', amount: '$49.00', status: '완료' },
                          { date: '2023.12.01', amount: '$49.00', status: '완료' },
                          { date: '2023.11.01', amount: '$49.00', status: '완료' },
                        ].map((invoice, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                          >
                            <div>
                              <p className="font-medium">{invoice.date}</p>
                              <p className="text-sm text-gray-600">{invoice.status}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">{invoice.amount}</p>
                              <Button variant="ghost" size="sm">
                                영수증
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {activeTab === 'notifications' && (
                <Card>
                  <h2 className="text-2xl font-bold mb-6">알림 설정</h2>

                  <div className="space-y-6">
                    {[
                      {
                        title: '이메일 알림',
                        description: '프로젝트 업데이트 및 중요한 알림을 이메일로 받습니다',
                      },
                      {
                        title: '배포 알림',
                        description: '프로젝트 배포 상태를 이메일로 알려드립니다',
                      },
                      {
                        title: '협업 알림',
                        description: '팀원이 프로젝트를 수정하면 알림을 받습니다',
                      },
                      {
                        title: '마케팅 이메일',
                        description: '새로운 기능 및 프로모션 정보를 받습니다',
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start justify-between py-4 border-b">
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{item.title}</h3>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
