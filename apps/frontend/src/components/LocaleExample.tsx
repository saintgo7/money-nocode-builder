/**
 * Locale Example Component
 * Demonstrates locale-aware formatting
 */

'use client';

import { useLocale } from '@/hooks/useLocale';

export function LocaleExample() {
  const { locale, currency, date, money, number } = useLocale();

  // Example data
  const now = new Date();
  const price = 49.99;
  const largeNumber = 1234567;
  const fileSize = 1536000; // bytes
  const percentage = 23.5;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">
          Locale: <span className="text-blue-600">{locale}</span>
        </h2>
        <p className="text-gray-600">
          Default Currency: <span className="font-semibold">{currency}</span>
        </p>
      </div>

      {/* Date Formatting Examples */}
      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
        <h3 className="text-xl font-bold mb-4">📅 Date Formatting</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Full:</span>
            <span className="font-mono">{date.format(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Date & Time:</span>
            <span className="font-mono">{date.formatDateTime(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Time Only:</span>
            <span className="font-mono">{date.formatTime(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Short:</span>
            <span className="font-mono">{date.formatShort(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Long:</span>
            <span className="font-mono">{date.formatLong(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Relative:</span>
            <span className="font-mono">
              {date.formatRelative(new Date(Date.now() - 3600000))}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Smart:</span>
            <span className="font-mono">{date.formatSmart(now)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Duration:</span>
            <span className="font-mono">{date.formatDuration(3665000)}</span>
          </div>
        </div>
      </section>

      {/* Currency Formatting Examples */}
      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
        <h3 className="text-xl font-bold mb-4">💰 Currency Formatting</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Default:</span>
            <span className="font-mono">{money.format(price)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">USD:</span>
            <span className="font-mono">{money.format(price, 'USD')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">KRW:</span>
            <span className="font-mono">{money.format(65000, 'KRW')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Compact:</span>
            <span className="font-mono">{money.formatCompact(1234567)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Whole:</span>
            <span className="font-mono">{money.formatWhole(price)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Monthly Price:</span>
            <span className="font-mono">
              {money.formatPrice(price, currency, 'month')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Yearly Price:</span>
            <span className="font-mono">
              {money.formatPrice(price * 10, currency, 'year')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Range:</span>
            <span className="font-mono">{money.formatRange(10, 100)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Discount:</span>
            <span className="font-mono text-green-600">
              {money.formatDiscount(20)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Savings:</span>
            <span className="font-mono text-green-600">
              {money.formatSavings(10)}
            </span>
          </div>
        </div>
      </section>

      {/* Number Formatting Examples */}
      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
        <h3 className="text-xl font-bold mb-4">🔢 Number Formatting</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Number:</span>
            <span className="font-mono">{number.format(largeNumber)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Compact:</span>
            <span className="font-mono">{number.formatCompact(largeNumber)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Percentage:</span>
            <span className="font-mono">{number.formatPercentage(percentage)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">File Size:</span>
            <span className="font-mono">{number.formatFileSize(fileSize)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Large File:</span>
            <span className="font-mono">
              {number.formatFileSize(1536000000)}
            </span>
          </div>
        </div>
      </section>

      {/* Real-world Examples */}
      <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
        <h3 className="text-xl font-bold mb-4">🌍 Real-world Examples</h3>
        <div className="space-y-4">
          {/* Project Card */}
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold">My Blog Project</h4>
              <span className="text-sm text-gray-500">
                {date.formatRelative(new Date(Date.now() - 86400000 * 2))}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Created: {date.formatShort(new Date(Date.now() - 86400000 * 30))}
            </p>
            <div className="flex gap-4 text-sm">
              <span>Files: {number.format(24)}</span>
              <span>Size: {number.formatFileSize(2048000)}</span>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="border rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
            <h4 className="font-semibold mb-2">Pro Plan</h4>
            <div className="text-3xl font-bold mb-1">
              {money.formatPrice(49, currency, 'month')}
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {money.formatSavings(10)} with annual billing
            </p>
            <p className="text-sm text-green-600">
              {money.formatDiscount(20)} - Limited time offer!
            </p>
          </div>

          {/* Analytics Card */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-3">This Month's Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-600">Projects</div>
                <div className="text-2xl font-bold">
                  {number.formatCompact(1250)}
                </div>
                <div className="text-sm text-green-600">
                  +{number.formatPercentage(15)} vs last month
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Revenue</div>
                <div className="text-2xl font-bold">
                  {money.formatCompact(15000)}
                </div>
                <div className="text-sm text-green-600">
                  +{number.formatPercentage(23)} vs last month
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
