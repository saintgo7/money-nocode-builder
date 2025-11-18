/**
 * Currency Formatting Utilities
 * Provides locale-aware currency formatting
 */

// Currency symbols mapping
const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  KRW: '₩',
  CNY: '¥',
  INR: '₹',
  CAD: 'C$',
  AUD: 'A$',
  CHF: 'Fr',
  BRL: 'R$',
  MXN: 'Mex$',
};

// Locale to currency mapping
const localeToCurrency: Record<string, string> = {
  en: 'USD',
  'en-US': 'USD',
  'en-GB': 'GBP',
  'en-CA': 'CAD',
  'en-AU': 'AUD',
  ko: 'KRW',
  'ko-KR': 'KRW',
  ja: 'JPY',
  'ja-JP': 'JPY',
  'zh-CN': 'CNY',
  fr: 'EUR',
  de: 'EUR',
  es: 'EUR',
  it: 'EUR',
};

/**
 * Get default currency for locale
 */
export function getDefaultCurrency(locale: string = 'en'): string {
  return localeToCurrency[locale] || 'USD';
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: string = 'USD'): string {
  return currencySymbols[currency] || currency;
}

/**
 * Format currency with locale
 */
export function formatCurrency(
  amount: number,
  locale: string = 'en',
  currency?: string,
  options?: Intl.NumberFormatOptions
): string {
  const currencyCode = currency || getDefaultCurrency(locale);

  const defaultOptions: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: currencyCode,
    ...options,
  };

  try {
    return new Intl.NumberFormat(locale, defaultOptions).format(amount);
  } catch (error) {
    console.error('Currency formatting error:', error);
    return `${getCurrencySymbol(currencyCode)}${amount.toFixed(2)}`;
  }
}

/**
 * Format currency compact (e.g., "$1.2K", "₩120만")
 */
export function formatCurrencyCompact(
  amount: number,
  locale: string = 'en',
  currency?: string
): string {
  const currencyCode = currency || getDefaultCurrency(locale);

  try {
    // For Korean, use 만 (10,000) and 억 (100,000,000)
    if (locale === 'ko' || locale === 'ko-KR') {
      if (amount >= 100000000) {
        return `${getCurrencySymbol(currencyCode)}${(amount / 100000000).toFixed(1)}억`;
      } else if (amount >= 10000) {
        return `${getCurrencySymbol(currencyCode)}${(amount / 10000).toFixed(1)}만`;
      } else {
        return formatCurrency(amount, locale, currencyCode, {
          maximumFractionDigits: 0,
        });
      }
    }

    // For other locales, use K, M, B
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      notation: 'compact',
      compactDisplay: 'short',
    }).format(amount);
  } catch (error) {
    console.error('Compact currency formatting error:', error);

    // Fallback
    if (amount >= 1000000000) {
      return `${getCurrencySymbol(currencyCode)}${(amount / 1000000000).toFixed(1)}B`;
    } else if (amount >= 1000000) {
      return `${getCurrencySymbol(currencyCode)}${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `${getCurrencySymbol(currencyCode)}${(amount / 1000).toFixed(1)}K`;
    } else {
      return `${getCurrencySymbol(currencyCode)}${amount.toFixed(2)}`;
    }
  }
}

/**
 * Format currency without decimals
 */
export function formatCurrencyWhole(
  amount: number,
  locale: string = 'en',
  currency?: string
): string {
  return formatCurrency(amount, locale, currency, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

/**
 * Format currency for display in pricing tables
 */
export function formatPrice(
  amount: number,
  locale: string = 'en',
  currency?: string,
  period?: 'month' | 'year' | 'once'
): string {
  const formattedAmount = formatCurrencyWhole(amount, locale, currency);

  if (!period) {
    return formattedAmount;
  }

  const periodText = {
    month: locale === 'ko' ? '/월' : '/mo',
    year: locale === 'ko' ? '/년' : '/yr',
    once: locale === 'ko' ? '(일회성)' : '(once)',
  };

  return `${formattedAmount}${periodText[period]}`;
}

/**
 * Format percentage
 */
export function formatPercentage(
  value: number,
  locale: string = 'en',
  options?: Intl.NumberFormatOptions
): string {
  const defaultOptions: Intl.NumberFormatOptions = {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  };

  try {
    return new Intl.NumberFormat(locale, defaultOptions).format(value / 100);
  } catch (error) {
    console.error('Percentage formatting error:', error);
    return `${value.toFixed(2)}%`;
  }
}

/**
 * Format number with locale
 */
export function formatNumber(
  value: number,
  locale: string = 'en',
  options?: Intl.NumberFormatOptions
): string {
  try {
    return new Intl.NumberFormat(locale, options).format(value);
  } catch (error) {
    console.error('Number formatting error:', error);
    return value.toString();
  }
}

/**
 * Format number compact (e.g., "1.2K", "3.5M")
 */
export function formatNumberCompact(
  value: number,
  locale: string = 'en'
): string {
  try {
    // For Korean, use 만 (10,000) and 억 (100,000,000)
    if (locale === 'ko' || locale === 'ko-KR') {
      if (value >= 100000000) {
        return `${(value / 100000000).toFixed(1)}억`;
      } else if (value >= 10000) {
        return `${(value / 10000).toFixed(1)}만`;
      } else {
        return formatNumber(value, locale);
      }
    }

    return new Intl.NumberFormat(locale, {
      notation: 'compact',
      compactDisplay: 'short',
    }).format(value);
  } catch (error) {
    console.error('Compact number formatting error:', error);

    // Fallback
    if (value >= 1000000000) {
      return `${(value / 1000000000).toFixed(1)}B`;
    } else if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    } else {
      return value.toString();
    }
  }
}

/**
 * Format file size (bytes to KB, MB, GB)
 */
export function formatFileSize(
  bytes: number,
  locale: string = 'en'
): string {
  const units = locale === 'ko'
    ? ['바이트', 'KB', 'MB', 'GB', 'TB']
    : ['bytes', 'KB', 'MB', 'GB', 'TB'];

  if (bytes === 0) return `0 ${units[0]}`;

  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);

  return `${formatNumber(value, locale, { maximumFractionDigits: 2 })} ${units[i]}`;
}

/**
 * Convert currency (basic conversion, should use real exchange rates in production)
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  exchangeRate?: number
): number {
  // Basic exchange rates (should be fetched from API in production)
  const basicRates: Record<string, Record<string, number>> = {
    USD: { USD: 1, KRW: 1300, EUR: 0.92, GBP: 0.79, JPY: 148 },
    KRW: { USD: 0.00077, KRW: 1, EUR: 0.00071, GBP: 0.00061, JPY: 0.11 },
    EUR: { USD: 1.09, KRW: 1415, EUR: 1, GBP: 0.86, JPY: 161 },
    GBP: { USD: 1.27, KRW: 1650, EUR: 1.16, GBP: 1, JPY: 188 },
    JPY: { USD: 0.0068, KRW: 8.8, EUR: 0.0062, GBP: 0.0053, JPY: 1 },
  };

  const rate = exchangeRate || basicRates[fromCurrency]?.[toCurrency] || 1;
  return amount * rate;
}

/**
 * Format currency range (e.g., "$10 - $50", "₩10,000 - ₩50,000")
 */
export function formatCurrencyRange(
  minAmount: number,
  maxAmount: number,
  locale: string = 'en',
  currency?: string
): string {
  const min = formatCurrencyWhole(minAmount, locale, currency);
  const max = formatCurrencyWhole(maxAmount, locale, currency);
  const separator = locale === 'ko' ? ' ~ ' : ' - ';

  return `${min}${separator}${max}`;
}

/**
 * Parse currency string to number
 */
export function parseCurrency(currencyString: string): number {
  // Remove currency symbols and separators
  const cleanedString = currencyString
    .replace(/[^0-9.-]/g, '')
    .replace(',', '');

  const value = parseFloat(cleanedString);

  return isNaN(value) ? 0 : value;
}

/**
 * Format discount (e.g., "-20%", "20% 할인")
 */
export function formatDiscount(
  percentage: number,
  locale: string = 'en'
): string {
  if (locale === 'ko') {
    return `${percentage}% 할인`;
  } else {
    return `-${percentage}%`;
  }
}

/**
 * Format savings (e.g., "Save $10", "₩10,000 절약")
 */
export function formatSavings(
  amount: number,
  locale: string = 'en',
  currency?: string
): string {
  const formattedAmount = formatCurrencyWhole(amount, locale, currency);

  if (locale === 'ko') {
    return `${formattedAmount} 절약`;
  } else {
    return `Save ${formattedAmount}`;
  }
}
