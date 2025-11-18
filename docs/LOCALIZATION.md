# 로컬라이제이션 가이드 (Localization Guide)

머니 노코드 빌더의 완전한 로컬라이제이션 시스템 가이드입니다.

## 목차

- [개요](#개요)
- [날짜/시간 포맷팅](#날짜시간-포맷팅)
- [통화 포맷팅](#통화-포맷팅)
- [숫자 포맷팅](#숫자-포맷팅)
- [사용 예제](#사용-예제)
- [지원 언어](#지원-언어)

## 개요

플랫폼은 다음 로케일을 지원합니다:
- 🇺🇸 영어 (en, en-US)
- 🇰🇷 한국어 (ko, ko-KR)

### 설치

```bash
npm install date-fns
```

### 기본 사용법

```typescript
import { useLocale } from '@/hooks/useLocale';

function MyComponent() {
  const { locale, currency, date, money, number } = useLocale();

  return (
    <div>
      <p>현재 로케일: {locale}</p>
      <p>기본 통화: {currency}</p>
    </div>
  );
}
```

## 날짜/시간 포맷팅

### 기본 날짜 포맷

```typescript
import { useLocale } from '@/hooks/useLocale';

function DateExample() {
  const { date } = useLocale();
  const now = new Date();

  return (
    <div>
      {/* 전체 날짜 */}
      <p>{date.format(now)}</p>
      {/* en: January 15, 2024 */}
      {/* ko: 2024년 1월 15일 */}

      {/* 날짜 + 시간 */}
      <p>{date.formatDateTime(now)}</p>
      {/* en: January 15, 2024 at 3:30 PM */}
      {/* ko: 2024년 1월 15일 오후 3:30 */}

      {/* 시간만 */}
      <p>{date.formatTime(now)}</p>
      {/* en: 3:30 PM */}
      {/* ko: 오후 3:30 */}

      {/* 짧은 형식 */}
      <p>{date.formatShort(now)}</p>
      {/* en: 01/15/2024 */}
      {/* ko: 2024. 1. 15. */}

      {/* 긴 형식 */}
      <p>{date.formatLong(now)}</p>
      {/* en: Monday, January 15, 2024 */}
      {/* ko: 2024년 1월 15일 월요일 */}
    </div>
  );
}
```

### 상대적 시간 표시

```typescript
const { date } = useLocale();

// 1시간 전
date.formatRelative(new Date(Date.now() - 3600000))
// en: "1 hour ago"
// ko: "1시간 전"

// 3일 전
date.formatRelative(new Date(Date.now() - 259200000))
// en: "3 days ago"
// ko: "3일 전"

// 2개월 전
date.formatRelative(new Date(Date.now() - 5184000000))
// en: "2 months ago"
// ko: "2개월 전"
```

### 스마트 날짜 표시

```typescript
const { date } = useLocale();

// 오늘
date.formatSmart(new Date())
// en: "Today"
// ko: "오늘"

// 어제
date.formatSmart(new Date(Date.now() - 86400000))
// en: "Yesterday"
// ko: "어제"

// 그 이전
date.formatSmart(new Date(Date.now() - 172800000))
// en: "January 13, 2024"
// ko: "2024년 1월 13일"
```

### 타임스탬프 포맷

```typescript
const { date } = useLocale();

// 시간 포함
date.formatTimestamp(new Date(), true)
// en: "Today 3:30 PM"
// ko: "오늘 오후 3:30"

// 시간 제외
date.formatTimestamp(new Date(), false)
// en: "Today"
// ko: "오늘"
```

### 기간 포맷

```typescript
const { date } = useLocale();

// 1시간 5분 30초
date.formatDuration(3930000)
// en: "1h 5m"
// ko: "1시간 5분"

// 2일 3시간
date.formatDuration(183600000)
// en: "2d 3h"
// ko: "2일 3시간"
```

## 통화 포맷팅

### 기본 통화 표시

```typescript
import { useLocale } from '@/hooks/useLocale';

function PriceExample() {
  const { money } = useLocale();

  return (
    <div>
      {/* 기본 포맷 */}
      <p>{money.format(49.99)}</p>
      {/* en: $49.99 */}
      {/* ko: ₩49 */}

      {/* 특정 통화 지정 */}
      <p>{money.format(49.99, 'USD')}</p>
      {/* $49.99 (모든 로케일) */}

      <p>{money.format(65000, 'KRW')}</p>
      {/* ₩65,000 (모든 로케일) */}

      {/* 소수점 없이 */}
      <p>{money.formatWhole(49.99)}</p>
      {/* en: $50 */}
      {/* ko: ₩50 */}
    </div>
  );
}
```

### 간결한 통화 표시

```typescript
const { money } = useLocale();

// 영어 로케일
money.formatCompact(1234567)      // "$1.2M"
money.formatCompact(12345)        // "$12.3K"

// 한국어 로케일
money.formatCompact(12345678)     // "₩1,234.6만"
money.formatCompact(123456789)    // "₩1.2억"
```

### 가격 표시 (구독)

```typescript
const { money } = useLocale();

// 월간 가격
money.formatPrice(49, 'USD', 'month')
// en: "$49/mo"
// ko: "$49/월"

// 연간 가격
money.formatPrice(490, 'USD', 'year')
// en: "$490/yr"
// ko: "$490/년"

// 일회성
money.formatPrice(99, 'USD', 'once')
// en: "$99 (once)"
// ko: "$99 (일회성)"
```

### 가격 범위

```typescript
const { money } = useLocale();

money.formatRange(10, 100)
// en: "$10 - $100"
// ko: "₩10 ~ ₩100"

money.formatRange(10, 100, 'EUR')
// "€10 - €100" (모든 로케일)
```

### 할인 및 절약

```typescript
const { money } = useLocale();

// 할인
money.formatDiscount(20)
// en: "-20%"
// ko: "20% 할인"

// 절약
money.formatSavings(10)
// en: "Save $10"
// ko: "$10 절약"
```

## 숫자 포맷팅

### 기본 숫자 표시

```typescript
const { number } = useLocale();

// 천 단위 구분
number.format(1234567)
// en: "1,234,567"
// ko: "1,234,567"

// 소수점
number.format(1234.5678, { maximumFractionDigits: 2 })
// "1,234.57"
```

### 간결한 숫자 표시

```typescript
const { number } = useLocale();

// 영어 로케일
number.formatCompact(1234567)     // "1.2M"
number.formatCompact(12345)       // "12.3K"
number.formatCompact(1234567890)  // "1.2B"

// 한국어 로케일
number.formatCompact(12345)       // "1.2만"
number.formatCompact(123456789)   // "1.2억"
```

### 백분율 표시

```typescript
const { number } = useLocale();

number.formatPercentage(23.5)
// "23.5%"

number.formatPercentage(100)
// "100%"

number.formatPercentage(0.5)
// "0.5%"
```

### 파일 크기 표시

```typescript
const { number } = useLocale();

number.formatFileSize(1024)
// en: "1 KB"
// ko: "1 KB"

number.formatFileSize(1536000)
// en: "1.5 MB"
// ko: "1.5 MB"

number.formatFileSize(1536000000)
// en: "1.43 GB"
// ko: "1.43 GB"
```

## 사용 예제

### 프로젝트 카드

```typescript
function ProjectCard({ project }) {
  const { date, number } = useLocale();

  return (
    <div className="border rounded-lg p-4">
      <h3>{project.name}</h3>

      <div className="text-sm text-gray-600">
        생성일: {date.formatShort(project.createdAt)}
      </div>

      <div className="text-sm text-gray-500">
        {date.formatRelative(project.updatedAt)}
      </div>

      <div className="flex gap-4 mt-2">
        <span>파일: {number.format(project.fileCount)}</span>
        <span>크기: {number.formatFileSize(project.size)}</span>
      </div>
    </div>
  );
}
```

### 가격 카드

```typescript
function PricingCard({ plan }) {
  const { money, number } = useLocale();

  return (
    <div className="border rounded-lg p-6">
      <h3 className="text-xl font-bold">{plan.name}</h3>

      <div className="text-4xl font-bold my-4">
        {money.formatPrice(plan.price, plan.currency, 'month')}
      </div>

      {plan.discount && (
        <div className="text-green-600">
          {money.formatDiscount(plan.discount)}
        </div>
      )}

      {plan.savings && (
        <div className="text-green-600">
          {money.formatSavings(plan.savings)}
        </div>
      )}

      <ul className="mt-4 space-y-2">
        {plan.features.map((feature, i) => (
          <li key={i}>✓ {feature}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 대시보드 통계

```typescript
function DashboardStats({ stats }) {
  const { number, date } = useLocale();

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-sm text-gray-600">총 프로젝트</div>
        <div className="text-3xl font-bold">
          {number.formatCompact(stats.totalProjects)}
        </div>
        <div className="text-sm text-green-600">
          +{number.formatPercentage(stats.projectGrowth)}
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-sm text-gray-600">이번 달 수익</div>
        <div className="text-3xl font-bold">
          {money.formatCompact(stats.revenue)}
        </div>
        <div className="text-sm text-green-600">
          +{number.formatPercentage(stats.revenueGrowth)}
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-sm text-gray-600">마지막 배포</div>
        <div className="text-lg font-semibold">
          {date.formatRelative(stats.lastDeployment)}
        </div>
      </div>
    </div>
  );
}
```

### 활동 피드

```typescript
function ActivityFeed({ activities }) {
  const { date } = useLocale();

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-3">
          <div className="flex-1">
            <p className="font-medium">{activity.message}</p>
            <p className="text-sm text-gray-500">
              {date.formatRelative(activity.createdAt)}
            </p>
          </div>
          <div className="text-xs text-gray-400">
            {date.formatTime(activity.createdAt)}
          </div>
        </div>
      ))}
    </div>
  );
}
```

## 지원 언어

### 현재 지원

- **영어 (English)**: en, en-US
  - 통화: USD ($)
  - 날짜 형식: MM/DD/YYYY
  - 시간 형식: 12시간제 (AM/PM)

- **한국어 (Korean)**: ko, ko-KR
  - 통화: KRW (₩)
  - 날짜 형식: YYYY년 M월 D일
  - 시간 형식: 12시간제 (오전/오후)

### 추가 예정

- 일본어 (Japanese): ja, ja-JP
- 중국어 (Chinese): zh, zh-CN
- 스페인어 (Spanish): es, es-ES
- 프랑스어 (French): fr, fr-FR
- 독일어 (German): de, de-DE

## 새 로케일 추가하기

### 1. 번역 파일 추가

```
apps/frontend/public/locales/
├── [locale]/
│   ├── common.json
│   ├── auth.json
│   ├── projects.json
│   ├── templates.json
│   ├── pricing.json
│   └── dashboard.json
```

### 2. date-fns 로케일 추가

```typescript
// apps/frontend/src/lib/i18n/date.ts
import { ja } from 'date-fns/locale';

const locales: Record<string, Locale> = {
  ko: ko,
  en: enUS,
  ja: ja, // 추가
};
```

### 3. 통화 매핑 추가

```typescript
// apps/frontend/src/lib/i18n/currency.ts
const localeToCurrency: Record<string, string> = {
  en: 'USD',
  ko: 'KRW',
  ja: 'JPY', // 추가
};
```

### 4. Next.js 설정 업데이트

```javascript
// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'ko', 'ja'], // 추가
    defaultLocale: 'en',
  },
};
```

## 베스트 프랙티스

### 1. 항상 훅 사용

```typescript
// ✅ 좋음
const { money } = useLocale();
const price = money.format(49.99);

// ❌ 나쁨
const price = `$${amount.toFixed(2)}`;
```

### 2. 날짜는 항상 ISO 형식으로 저장

```typescript
// ✅ 좋음
const createdAt = new Date().toISOString();
// "2024-01-15T10:30:00.000Z"

// ❌ 나쁨
const createdAt = "01/15/2024";
```

### 3. 서버에서 로케일 전달

```typescript
// API 응답에 로케일 정보 포함하지 않기
// 클라이언트에서 로케일 기반으로 포맷팅

// ✅ 좋음
{
  "price": 49.99,
  "currency": "USD",
  "createdAt": "2024-01-15T10:30:00Z"
}

// ❌ 나쁨
{
  "priceFormatted": "$49.99",
  "createdAtFormatted": "January 15, 2024"
}
```

## 문제 해결

### 날짜가 올바르게 표시되지 않음

```typescript
// date-fns 로케일이 올바르게 임포트되었는지 확인
import { ko } from 'date-fns/locale';

// 날짜가 유효한지 확인
import { isValid, parseISO } from 'date-fns';

const dateObj = parseISO(dateString);
if (isValid(dateObj)) {
  // 포맷팅
}
```

### 통화 심볼이 표시되지 않음

```typescript
// Intl API가 지원되는지 확인
if (typeof Intl !== 'undefined') {
  // 안전하게 사용
}

// 폴백 제공
const formatted = formatCurrency(amount, locale, currency);
```

## 참고 자료

- [date-fns 문서](https://date-fns.org/)
- [Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [Next.js i18n](https://nextjs.org/docs/advanced-features/i18n-routing)
