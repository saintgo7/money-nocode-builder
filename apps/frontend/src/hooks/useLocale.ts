/**
 * Locale Hook
 * Provides locale-aware formatting utilities
 */

import { useRouter } from 'next/router';
import { useMemo } from 'react';
import {
  formatDate,
  formatDateTime,
  formatTime,
  formatDateShort,
  formatDateLong,
  formatRelativeTime,
  formatTimestamp,
  formatDuration,
  formatDateSmart,
} from '@/lib/i18n/date';
import {
  formatCurrency,
  formatCurrencyCompact,
  formatCurrencyWhole,
  formatPrice,
  formatPercentage,
  formatNumber,
  formatNumberCompact,
  formatFileSize,
  formatCurrencyRange,
  formatDiscount,
  formatSavings,
  getDefaultCurrency,
} from '@/lib/i18n/currency';

export function useLocale() {
  const router = useRouter();
  const locale = router.locale || 'en';
  const currency = getDefaultCurrency(locale);

  // Date formatting functions
  const date = useMemo(
    () => ({
      format: (date: Date | string | number, formatStr?: string) =>
        formatDate(date, formatStr, locale),
      formatDateTime: (date: Date | string | number) =>
        formatDateTime(date, locale),
      formatTime: (date: Date | string | number) => formatTime(date, locale),
      formatShort: (date: Date | string | number) =>
        formatDateShort(date, locale),
      formatLong: (date: Date | string | number) =>
        formatDateLong(date, locale),
      formatRelative: (date: Date | string | number) =>
        formatRelativeTime(date, locale),
      formatTimestamp: (date: Date | string | number, showTime?: boolean) =>
        formatTimestamp(date, locale, showTime),
      formatSmart: (date: Date | string | number) =>
        formatDateSmart(date, locale),
      formatDuration: (milliseconds: number) =>
        formatDuration(milliseconds, locale),
    }),
    [locale]
  );

  // Currency formatting functions
  const money = useMemo(
    () => ({
      format: (amount: number, currencyCode?: string) =>
        formatCurrency(amount, locale, currencyCode),
      formatCompact: (amount: number, currencyCode?: string) =>
        formatCurrencyCompact(amount, locale, currencyCode),
      formatWhole: (amount: number, currencyCode?: string) =>
        formatCurrencyWhole(amount, locale, currencyCode),
      formatPrice: (
        amount: number,
        currencyCode?: string,
        period?: 'month' | 'year' | 'once'
      ) => formatPrice(amount, locale, currencyCode, period),
      formatRange: (min: number, max: number, currencyCode?: string) =>
        formatCurrencyRange(min, max, locale, currencyCode),
      formatDiscount: (percentage: number) => formatDiscount(percentage, locale),
      formatSavings: (amount: number, currencyCode?: string) =>
        formatSavings(amount, locale, currencyCode),
    }),
    [locale]
  );

  // Number formatting functions
  const number = useMemo(
    () => ({
      format: (value: number, options?: Intl.NumberFormatOptions) =>
        formatNumber(value, locale, options),
      formatCompact: (value: number) => formatNumberCompact(value, locale),
      formatPercentage: (value: number) => formatPercentage(value, locale),
      formatFileSize: (bytes: number) => formatFileSize(bytes, locale),
    }),
    [locale]
  );

  return {
    locale,
    currency,
    date,
    money,
    number,
  };
}

// Re-export for convenience
export {
  formatDate,
  formatDateTime,
  formatTime,
  formatCurrency,
  formatNumber,
};
