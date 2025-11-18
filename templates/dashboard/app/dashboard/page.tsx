import { Metadata } from 'next';
import { StatCard } from '@/components/StatCard';
import { ChartCard } from '@/components/ChartCard';
import { DataTable } from '@/components/DataTable';
import { ActivityFeed } from '@/components/ActivityFeed';

export const metadata: Metadata = {
  title: 'Dashboard | Admin Panel',
  description: 'Overview of your business metrics and performance',
};

async function getDashboardStats() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/stats`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error('Failed to fetch dashboard stats');
  return res.json();
}

async function getRecentOrders() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/recent`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error('Failed to fetch recent orders');
  return res.json();
}

async function getActivityFeed() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activity`, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error('Failed to fetch activity');
  return res.json();
}

export default async function DashboardPage() {
  const [stats, recentOrders, activity] = await Promise.all([
    getDashboardStats(),
    getRecentOrders(),
    getActivityFeed(),
  ]);

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          change={stats.revenueChange}
          trend={stats.revenueChange >= 0 ? 'up' : 'down'}
          icon="💰"
        />
        <StatCard
          title="New Customers"
          value={stats.newCustomers.toLocaleString()}
          change={stats.customersChange}
          trend={stats.customersChange >= 0 ? 'up' : 'down'}
          icon="👥"
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders.toLocaleString()}
          change={stats.ordersChange}
          trend={stats.ordersChange >= 0 ? 'up' : 'down'}
          icon="📦"
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate}%`}
          change={stats.conversionChange}
          trend={stats.conversionChange >= 0 ? 'up' : 'down'}
          icon="📈"
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <ChartCard
          title="Revenue Overview"
          description="Monthly revenue for the past 6 months"
          type="line"
          data={stats.revenueData}
        />
        <ChartCard
          title="Sales by Category"
          description="Distribution of sales across product categories"
          type="pie"
          data={stats.categoryData}
        />
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              Recent Orders
            </h2>
            <a
              href="/dashboard/orders"
              className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
            >
              View All →
            </a>
          </div>
          <DataTable
            columns={[
              { header: 'Order ID', accessor: 'id' },
              { header: 'Customer', accessor: 'customerName' },
              { header: 'Amount', accessor: 'amount', type: 'currency' },
              { header: 'Status', accessor: 'status', type: 'badge' },
              { header: 'Date', accessor: 'date', type: 'date' },
            ]}
            data={recentOrders}
          />
        </div>

        {/* Activity Feed */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Recent Activity
          </h2>
          <ActivityFeed activities={activity} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid md:grid-cols-4 gap-4">
        <button className="bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition font-semibold">
          + New Order
        </button>
        <button className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold">
          + Add Customer
        </button>
        <button className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold">
          + Add Product
        </button>
        <button className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold">
          📊 Generate Report
        </button>
      </div>

      {/* Performance Insights */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
          💡 Performance Insights
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-green-600 text-xl">✓</span>
            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                Revenue is up 23% this month
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Great job! You're on track to exceed your monthly target.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-yellow-600 text-xl">!</span>
            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                15 orders pending review
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Review pending orders to improve customer satisfaction.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-blue-600 text-xl">ℹ</span>
            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                Peak hours: 2-4 PM
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Most orders come in during afternoon hours. Consider running promotions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
