'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { format, subDays } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface AnalyticsData {
  pageViews: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgSessionDuration: string;
  conversionRate: number;
}

const AnalyticsDashboardPage = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [selectedMetric, setSelectedMetric] = useState<'views' | 'visitors' | 'conversions'>('views');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const analytics: AnalyticsData = {
    pageViews: 12547,
    uniqueVisitors: 8932,
    bounceRate: 42.3,
    avgSessionDuration: '2m 34s',
    conversionRate: 3.8
  };

  const generateChartLabels = (days: number) => {
    const labels = [];
    for (let i = days - 1; i >= 0; i--) {
      labels.push(format(subDays(new Date(), i), 'MMM dd'));
    }
    return labels;
  };

  const generateMockData = (days: number, min: number, max: number) => {
    return Array.from({ length: days }, () => 
      Math.floor(Math.random() * (max - min + 1)) + min
    );
  };

  const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
  const labels = generateChartLabels(days);

  const pageViewsData = {
    labels,
    datasets: [
      {
        label: 'Page Views',
        data: generateMockData(days, 1200, 2500),
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const visitorsData = {
    labels,
    datasets: [
      {
        label: 'Unique Visitors',
        data: generateMockData(days, 800, 1800),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      },
    ],
  };

  const deviceData = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [
      {
        data: [45, 42, 13],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
        ],
        borderWidth: 0,
      },
    ],
  };

  const topPages = [
    { path: '/landing-page-builder', views: 3421, bounce: 38.2 },
    { path: '/template-gallery', views: 2187, bounce: 45.1 },
    { path: '/workspace-dashboard', views: 1893, bounce: 32.7 },
    { path: '/template-customization-hub', views: 1654, bounce: 41.5 },
    { path: '/', views: 1432, bounce: 52.3 }
  ];

  const trafficSources = [
    { source: 'Organic Search', visitors: 4523, percentage: 50.6 },
    { source: 'Direct', visitors: 2134, percentage: 23.9 },
    { source: 'Social Media', visitors: 1456, percentage: 16.3 },
    { source: 'Referral', visitors: 819, percentage: 9.2 }
  ];

  if (!isHydrated) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto mb-4"></div>
          <p className="font-body text-sm text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header currentPath="/professional-tools/analytics-dashboard" />
      
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
                    <Icon name="ChartBarIcon" size={24} />
                  </div>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                    Analytics Dashboard
                  </h1>
                </div>
                <p className="font-body text-muted-foreground">
                  Track your landing page performance in real-time
                </p>
              </div>
              <div className="flex gap-3">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as any)}
                  className="px-4 py-3 bg-card border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                </select>
                <Link
                  href="/professional-tools"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-muted text-primary font-body font-medium rounded-md hover:bg-muted/80 transition-all duration-250">
                  <Icon name="ArrowLeftIcon" size={20} />
                  <span>Back</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {[
              { label: 'Page Views', value: analytics.pageViews.toLocaleString(), icon: 'EyeIcon', color: 'bg-blue-500', change: '+12.5%' },
              { label: 'Unique Visitors', value: analytics.uniqueVisitors.toLocaleString(), icon: 'UsersIcon', color: 'bg-green-500', change: '+8.2%' },
              { label: 'Bounce Rate', value: `${analytics.bounceRate}%`, icon: 'ArrowTrendingDownIcon', color: 'bg-orange-500', change: '-3.1%' },
              { label: 'Avg. Session', value: analytics.avgSessionDuration, icon: 'ClockIcon', color: 'bg-purple-500', change: '+15.3%' },
              { label: 'Conversion Rate', value: `${analytics.conversionRate}%`, icon: 'ChartBarIcon', color: 'bg-pink-500', change: '+5.7%' }
            ].map((metric, index) => (
              <div
                key={index}
                className="bg-card rounded-lg shadow-warm-md p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 ${metric.color} rounded-lg flex items-center justify-center text-white`}>
                    <Icon name={metric.icon as any} size={20} />
                  </div>
                  <span className={`text-xs font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </span>
                </div>
                <h3 className="font-body text-sm text-muted-foreground mb-1">{metric.label}</h3>
                <p className="font-heading text-2xl font-bold text-primary">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Page Views Chart */}
            <div className="lg:col-span-2 bg-card rounded-lg shadow-warm-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-lg font-semibold text-primary">Page Views Trend</h3>
                <div className="flex gap-2">
                  {['views', 'visitors', 'conversions'].map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric as any)}
                      className={`px-3 py-1 rounded-md font-body text-xs font-medium transition-colors ${
                        selectedMetric === metric
                          ? 'bg-accent text-white' :'bg-muted text-primary hover:bg-muted/80'
                      }`}
                    >
                      {metric.charAt(0).toUpperCase() + metric.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <Line
                data={pageViewsData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                  },
                  scales: {
                    y: { beginAtZero: true },
                  },
                }}
                height={300}
              />
            </div>

            {/* Device Distribution */}
            <div className="bg-card rounded-lg shadow-warm-md p-6">
              <h3 className="font-heading text-lg font-semibold text-primary mb-6">Device Distribution</h3>
              <div className="relative h-64">
                <Doughnut
                  data={deviceData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Pages */}
            <div className="bg-card rounded-lg shadow-warm-md p-6">
              <h3 className="font-heading text-lg font-semibold text-primary mb-6">Top Pages</h3>
              <div className="space-y-4">
                {topPages.map((page, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm font-medium text-primary truncate">{page.path}</p>
                      <p className="font-body text-xs text-muted-foreground">Bounce Rate: {page.bounce}%</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-body text-sm font-bold text-primary">{page.views.toLocaleString()}</p>
                      <p className="font-body text-xs text-muted-foreground">views</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Traffic Sources */}
            <div className="bg-card rounded-lg shadow-warm-md p-6">
              <h3 className="font-heading text-lg font-semibold text-primary mb-6">Traffic Sources</h3>
              <div className="space-y-4">
                {trafficSources.map((source, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-body text-sm text-primary">{source.source}</span>
                      <span className="font-body text-sm font-bold text-primary">{source.visitors.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-accent rounded-full h-2 transition-all duration-500"
                        style={{ width: `${source.percentage}%` }}
                      />
                    </div>
                    <span className="font-body text-xs text-muted-foreground">{source.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboardPage;