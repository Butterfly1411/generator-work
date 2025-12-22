'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  subscribers: number;
  revenue: number;
  isActive: boolean;
}

interface Transaction {
  id: string;
  customer: string;
  plan: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

const AdvancedMonetizationPage = () => {
  const [activeTab, setActiveTab] = useState<'plans' | 'transactions' | 'analytics' | 'settings'>('plans');
  const [selectedInterval, setSelectedInterval] = useState<'monthly' | 'yearly'>('monthly');

  const pricingPlans: PricingPlan[] = [
    {
      id: '1',
      name: 'Free',
      price: 0,
      interval: 'monthly',
      features: ['1 Landing Page', 'Basic Templates', 'Community Support'],
      subscribers: 1247,
      revenue: 0,
      isActive: true
    },
    {
      id: '2',
      name: 'Starter',
      price: 29,
      interval: 'monthly',
      features: ['5 Landing Pages', 'All Templates', 'Email Support', 'Custom Domain'],
      subscribers: 342,
      revenue: 9918,
      isActive: true
    },
    {
      id: '3',
      name: 'Professional',
      price: 79,
      interval: 'monthly',
      features: ['Unlimited Pages', 'Priority Support', 'White Label', 'Advanced Analytics', 'Team Collaboration'],
      subscribers: 156,
      revenue: 12324,
      isActive: true
    },
    {
      id: '4',
      name: 'Enterprise',
      price: 199,
      interval: 'monthly',
      features: ['Everything in Pro', 'Dedicated Support', 'Custom Integrations', 'SLA Guarantee', 'Onboarding'],
      subscribers: 43,
      revenue: 8557,
      isActive: true
    }
  ];

  const transactions: Transaction[] = [
    {
      id: '1',
      customer: 'John Smith',
      plan: 'Professional',
      amount: 79,
      status: 'completed',
      date: '2025-12-22'
    },
    {
      id: '2',
      customer: 'Sarah Johnson',
      plan: 'Starter',
      amount: 29,
      status: 'completed',
      date: '2025-12-22'
    },
    {
      id: '3',
      customer: 'Mike Davis',
      plan: 'Enterprise',
      amount: 199,
      status: 'pending',
      date: '2025-12-21'
    },
    {
      id: '4',
      customer: 'Emily Brown',
      plan: 'Professional',
      amount: 79,
      status: 'failed',
      date: '2025-12-21'
    }
  ];

  const tabs = [
    { id: 'plans', name: 'Pricing Plans', icon: 'CurrencyDollarIcon' },
    { id: 'transactions', name: 'Transactions', icon: 'BanknotesIcon', count: transactions.length },
    { id: 'analytics', name: 'Revenue Analytics', icon: 'ChartBarIcon' },
    { id: 'settings', name: 'Payment Settings', icon: 'CogIcon' }
  ];

  const totalRevenue = pricingPlans.reduce((sum, plan) => sum + plan.revenue, 0);
  const totalSubscribers = pricingPlans.reduce((sum, plan) => sum + plan.subscribers, 0);
  const avgRevenuePerUser = totalRevenue / totalSubscribers;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'failed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <>
      <Header currentPath="/professional-tools/advanced-monetization" />
      
      <div className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/professional-tools"
                  className="text-accent hover:text-accent/80 transition-colors">
                  <Icon name="ArrowLeftIcon" size={20} />
                </Link>
                <h1 className="font-heading text-3xl font-bold text-primary">
                  Advanced Monetization
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Manage subscriptions, payments, and revenue analytics
              </p>
            </div>
            <button className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
              <Icon name="PlusIcon" size={20} className="inline mr-2" />
              Create New Plan
            </button>
          </div>

          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Revenue</span>
                <Icon name="CurrencyDollarIcon" size={20} className="text-green-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">${totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-500 mt-1">+12.5% from last month</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Subscribers</span>
                <Icon name="UserGroupIcon" size={20} className="text-blue-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{totalSubscribers}</p>
              <p className="text-sm text-blue-500 mt-1">+8.3% from last month</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">ARPU</span>
                <Icon name="ChartBarIcon" size={20} className="text-purple-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">${avgRevenuePerUser.toFixed(2)}</p>
              <p className="text-sm text-purple-500 mt-1">+3.7% from last month</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Churn Rate</span>
                <Icon name="ArrowTrendingDownIcon" size={20} className="text-red-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">2.4%</p>
              <p className="text-sm text-green-500 mt-1">-0.8% from last month</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-8 border-b border-border">
            <div className="flex gap-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 font-body font-medium border-b-2 transition-all duration-250 ${
                    activeTab === tab.id
                      ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Icon name={tab.icon as any} size={20} />
                  <span>{tab.name}</span>
                  {tab.count && (
                    <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'plans' && (
            <>
              <div className="flex items-center justify-center gap-3 mb-8">
                <button
                  onClick={() => setSelectedInterval('monthly')}
                  className={`px-6 py-2 rounded-lg font-body font-medium transition-all duration-250 ${
                    selectedInterval === 'monthly' ?'bg-accent text-white' :'bg-card text-primary hover:bg-muted'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setSelectedInterval('yearly')}
                  className={`px-6 py-2 rounded-lg font-body font-medium transition-all duration-250 ${
                    selectedInterval === 'yearly' ?'bg-accent text-white' :'bg-card text-primary hover:bg-muted'
                  }`}
                >
                  Yearly
                  <span className="ml-2 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">
                    Save 20%
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pricingPlans.map((plan) => (
                  <div key={plan.id} className="bg-card rounded-lg p-6 shadow-warm-md border-2 border-border hover:border-accent transition-all duration-300">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      {plan.name}
                    </h3>
                    <div className="mb-6">
                      <span className="text-4xl font-heading font-bold text-primary">
                        ${selectedInterval === 'yearly' ? Math.floor(plan.price * 0.8 * 12) : plan.price}
                      </span>
                      <span className="text-muted-foreground">
                        /{selectedInterval === 'yearly' ? 'year' : 'month'}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <Icon name="CheckIcon" size={16} className="text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-primary">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mb-4 p-3 bg-background rounded-lg">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Subscribers</span>
                        <span className="font-medium text-primary">{plan.subscribers}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Revenue</span>
                        <span className="font-medium text-primary">${plan.revenue.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-4 py-2 bg-accent/10 text-accent font-body text-sm font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">
                        Edit
                      </button>
                      <button className="px-4 py-2 bg-background text-primary font-body text-sm font-medium rounded-md hover:bg-muted transition-all duration-250">
                        <Icon name="EllipsisVerticalIcon" size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'transactions' && (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <Icon name="CurrencyDollarIcon" size={24} className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-body font-semibold text-primary mb-1">
                          {transaction.customer}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{transaction.plan} Plan</span>
                          <span>•</span>
                          <span>{transaction.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-heading text-xl font-bold text-primary">
                        ${transaction.amount}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                      <button className="p-2 text-primary hover:bg-muted rounded-md transition-all duration-250">
                        <Icon name="EllipsisVerticalIcon" size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Revenue Breakdown
                </h3>
                <div className="space-y-4">
                  {pricingPlans.filter(p => p.price > 0).map((plan) => {
                    const percentage = (plan.revenue / totalRevenue) * 100;
                    return (
                      <div key={plan.id}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body text-primary">{plan.name}</span>
                          <span className="font-medium text-primary">
                            ${plan.revenue.toLocaleString()} ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full h-3 bg-background rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Monthly Recurring Revenue (MRR)
                </h3>
                <div className="space-y-4">
                  {[
                    { month: 'December 2025', mrr: 30799, growth: 12.5 },
                    { month: 'November 2025', mrr: 27375, growth: 8.3 },
                    { month: 'October 2025', mrr: 25267, growth: 15.2 },
                    { month: 'September 2025', mrr: 21926, growth: 6.8 }
                  ].map((data) => (
                    <div key={data.month} className="p-4 bg-background rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-body text-primary">{data.month}</span>
                        <span className={`text-sm font-medium ${data.growth > 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {data.growth > 0 ? '+' : ''}{data.growth}%
                        </span>
                      </div>
                      <p className="text-2xl font-heading font-bold text-primary">
                        ${data.mrr.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Subscriber Distribution
                </h3>
                <div className="space-y-4">
                  {pricingPlans.map((plan) => {
                    const percentage = (plan.subscribers / totalSubscribers) * 100;
                    return (
                      <div key={plan.id}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body text-primary">{plan.name}</span>
                          <span className="font-medium text-primary">
                            {plan.subscribers} ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full h-3 bg-background rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Key Metrics
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Lifetime Value (LTV)', value: '$1,247', trend: '+15.3%' },
                    { label: 'Customer Acquisition Cost', value: '$87', trend: '-8.2%' },
                    { label: 'Conversion Rate', value: '3.8%', trend: '+1.2%' },
                    { label: 'Average Contract Value', value: '$456', trend: '+12.5%' }
                  ].map((metric) => (
                    <div key={metric.label} className="p-4 bg-background rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-body text-muted-foreground">{metric.label}</span>
                        <span className={`text-sm font-medium ${metric.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {metric.trend}
                        </span>
                      </div>
                      <p className="text-2xl font-heading font-bold text-primary">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Payment Gateway
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'Stripe', icon: 'CreditCardIcon', connected: true },
                    { name: 'PayPal', icon: 'CreditCardIcon', connected: false },
                    { name: 'Square', icon: 'CreditCardIcon', connected: false }
                  ].map((gateway) => (
                    <div key={gateway.name} className="flex items-center justify-between p-4 bg-background rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon name={gateway.icon as any} size={24} className="text-accent" />
                        <span className="font-body font-medium text-primary">{gateway.name}</span>
                      </div>
                      {gateway.connected ? (
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                            Connected
                          </span>
                          <button className="px-4 py-2 bg-background text-primary text-sm font-medium rounded-md hover:bg-muted transition-all duration-250">
                            Configure
                          </button>
                        </div>
                      ) : (
                        <button className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent/90 transition-all duration-250">
                          Connect
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Subscription Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Trial Period (Days)
                    </label>
                    <input
                      type="number"
                      defaultValue={14}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Grace Period (Days)
                    </label>
                    <input
                      type="number"
                      defaultValue={3}
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                    />
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-body font-medium text-primary">Automatic Billing</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Automatically charge customers on renewal date
                        </p>
                      </div>
                      <button className="relative w-12 h-6 bg-accent rounded-full">
                        <span className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-body font-medium text-primary">Proration</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Prorate charges when upgrading/downgrading plans
                        </p>
                      </div>
                      <button className="relative w-12 h-6 bg-accent rounded-full">
                        <span className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Invoice Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Your Company"
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Company Address
                    </label>
                    <textarea
                      rows={3}
                      defaultValue="123 Business St, Suite 100&#10;San Francisco, CA 94102"
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body resize-none"
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-primary mb-2">
                      Tax ID / VAT Number
                    </label>
                    <input
                      type="text"
                      placeholder="XX-XXXXXXX"
                      className="w-full px-4 py-2 bg-background border-2 border-border rounded-md focus:border-accent focus:outline-none font-body"
                    />
                  </div>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md">
                <Icon name="CheckIcon" size={20} className="inline mr-2" />
                Save Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdvancedMonetizationPage;