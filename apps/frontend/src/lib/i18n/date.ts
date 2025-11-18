/**
 * Date and Time Localization Utilities
 * Provides locale-aware date and time formatting
 */

import { format as dateFnsFormat, formatDistanceToNow, isValid, parseISO } from 'date-fns';
import { ko, enUS } from 'date-fns/locale';

// Locale mapping
const locales: Record<string, Locale> = {
  ko: ko,
  en: enUS,
};

/**
 * Get date-fns locale from string
 */
export function getDateLocale(locale: string = 'en'): Locale {
  return locales[locale] || locales.en;
}

/**
 * Format date with locale
 */
export function formatDate(
  date: Date | string | number,
  formatStr: string = 'PPP',
  locale: string = 'en'
): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);

    if (!isValid(dateObj)) {
      return 'Invalid date';
    }

    return dateFnsFormat(dateObj, formatStr, {
      locale: getDateLocale(locale),
    });
  } catch (error) {
    console.error('Date formatting error:', error);
    return 'Invalid date';
  }
}

/**
 * Format date and time with locale
 */
export function formatDateTime(
  date: Date | string | number,
  locale: string = 'en'
): string {
  return formatDate(date, 'PPpp', locale);
}

/**
 * Format time only
 */
export function formatTime(
  date: Date | string | number,
  locale: string = 'en'
): string {
  return formatDate(date, 'p', locale);
}

/**
 * Format date only (short)
 */
export function formatDateShort(
  date: Date | string | number,
  locale: string = 'en'
): string {
  return formatDate(date, 'P', locale);
}

/**
 * Format date only (long)
 */
export function formatDateLong(
  date: Date | string | number,
  locale: string = 'en'
): string {
  return formatDate(date, 'PPPP', locale);
}

/**
 * Format relative time (e.g., "2 hours ago", "3일 전")
 */
export function formatRelativeTime(
  date: Date | string | number,
  locale: string = 'en'
): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);

    if (!isValid(dateObj)) {
      return 'Invalid date';
    }

    return formatDistanceToNow(dateObj, {
      addSuffix: true,
      locale: getDateLocale(locale),
    });
  } catch (error) {
    console.error('Relative time formatting error:', error);
    return 'Invalid date';
  }
}

/**
 * Format date using Intl.DateTimeFormat
 */
export function formatDateIntl(
  date: Date | string | number,
  locale: string = 'en',
  options?: Intl.DateTimeFormatOptions
): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);

    if (!isValid(dateObj)) {
      return 'Invalid date';
    }

    const defaultOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options,
    };

    return new Intl.DateTimeFormat(locale, defaultOptions).format(dateObj);
  } catch (error) {
    console.error('Intl date formatting error:', error);
    return 'Invalid date';
  }
}

/**
 * Format date and time using Intl.DateTimeFormat
 */
export function formatDateTimeIntl(
  date: Date | string | number,
  locale: string = 'en',
  options?: Intl.DateTimeFormatOptions
): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };

  return formatDateIntl(date, locale, defaultOptions);
}

/**
 * Get localized month names
 */
export function getMonthNames(locale: string = 'en'): string[] {
  const months: string[] = [];

  for (let i = 0; i < 12; i++) {
    const date = new Date(2024, i, 1);
    months.push(
      new Intl.DateTimeFormat(locale, { month: 'long' }).format(date)
    );
  }

  return months;
}

/**
 * Get localized day names
 */
export function getDayNames(locale: string = 'en'): string[] {
  const days: string[] = [];

  // Start from Sunday (0) to Saturday (6)
  for (let i = 0; i < 7; i++) {
    const date = new Date(2024, 0, i); // January 2024 starts on Monday
    days.push(
      new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date)
    );
  }

  return days;
}

/**
 * Format duration (e.g., "2h 30m", "2시간 30분")
 */
export function formatDuration(
  milliseconds: number,
  locale: string = 'en'
): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (locale === 'ko') {
    if (days > 0) {
      return `${days}일 ${hours % 24}시간`;
    } else if (hours > 0) {
      return `${hours}시간 ${minutes % 60}분`;
    } else if (minutes > 0) {
      return `${minutes}분 ${seconds % 60}초`;
    } else {
      return `${seconds}초`;
    }
  } else {
    if (days > 0) {
      return `${days}d ${hours % 24}h`;
    } else if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  }
}

/**
 * Check if date is today
 */
export function isToday(date: Date | string | number): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  const today = new Date();

  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if date is yesterday
 */
export function isYesterday(date: Date | string | number): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  return (
    dateObj.getDate() === yesterday.getDate() &&
    dateObj.getMonth() === yesterday.getMonth() &&
    dateObj.getFullYear() === yesterday.getFullYear()
  );
}

/**
 * Format date with "Today", "Yesterday" labels
 */
export function formatDateSmart(
  date: Date | string | number,
  locale: string = 'en'
): string {
  if (isToday(date)) {
    return locale === 'ko' ? '오늘' : 'Today';
  } else if (isYesterday(date)) {
    return locale === 'ko' ? '어제' : 'Yesterday';
  } else {
    return formatDate(date, 'PPP', locale);
  }
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(
  date: Date | string | number,
  locale: string = 'en',
  showTime: boolean = true
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);

  if (isToday(dateObj)) {
    const today = locale === 'ko' ? '오늘' : 'Today';
    return showTime ? `${today} ${formatTime(dateObj, locale)}` : today;
  } else if (isYesterday(dateObj)) {
    const yesterday = locale === 'ko' ? '어제' : 'Yesterday';
    return showTime ? `${yesterday} ${formatTime(dateObj, locale)}` : yesterday;
  } else {
    return showTime
      ? formatDateTime(dateObj, locale)
      : formatDate(dateObj, 'PPP', locale);
  }
}
