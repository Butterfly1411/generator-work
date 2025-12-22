'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/common/Header';

interface TestSuite {
  id: string;
  name: string;
  description: string;
  tests: number;
  passed: number;
  failed: number;
  status: 'passing' | 'failing' | 'running' | 'pending';
  lastRun: string;
  duration: string;
}

interface TestResult {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: string;
  error?: string;
  browser?: string;
}

const AutomatedTestingPage = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'browser' | 'performance' | 'accessibility'>('overview');
  const [isRunning, setIsRunning] = useState(false);

  const testSuites: TestSuite[] = [
    {
      id: '1',
      name: 'Cross-Browser Compatibility',
      description: 'Test landing pages across Chrome, Firefox, Safari, and Edge',
      tests: 24,
      passed: 22,
      failed: 2,
      status: 'failing',
      lastRun: '2 hours ago',
      duration: '3m 45s'
    },
    {
      id: '2',
      name: 'Responsive Design',
      description: 'Verify layout on mobile, tablet, and desktop viewports',
      tests: 18,
      passed: 18,
      failed: 0,
      status: 'passing',
      lastRun: '1 hour ago',
      duration: '2m 12s'
    },
    {
      id: '3',
      name: 'Form Validation',
      description: 'Test all form fields, validation rules, and submissions',
      tests: 15,
      passed: 14,
      failed: 1,
      status: 'failing',
      lastRun: '30 minutes ago',
      duration: '1m 38s'
    },
    {
      id: '4',
      name: 'Performance Benchmarks',
      description: 'Monitor page load times, First Contentful Paint, and LCP',
      tests: 12,
      passed: 12,
      failed: 0,
      status: 'passing',
      lastRun: '15 minutes ago',
      duration: '4m 21s'
    }
  ];

  const testResults: TestResult[] = [
    {
      id: '1',
      name: 'Header Navigation Links',
      status: 'passed',
      duration: '1.2s',
      browser: 'Chrome'
    },
    {
      id: '2',
      name: 'Contact Form Submission',
      status: 'failed',
      duration: '2.8s',
      browser: 'Firefox',
      error: 'Form validation message not displayed'
    },
    {
      id: '3',
      name: 'Mobile Menu Toggle',
      status: 'passed',
      duration: '0.9s',
      browser: 'Safari'
    },
    {
      id: '4',
      name: 'CTA Button Redirect',
      status: 'passed',
      duration: '1.5s',
      browser: 'Edge'
    },
    {
      id: '5',
      name: 'Image Loading',
      status: 'failed',
      duration: '3.2s',
      browser: 'Chrome',
      error: 'Image failed to load within timeout'
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Test Overview', icon: 'ChartBarIcon' },
    { id: 'browser', name: 'Browser Tests', icon: 'GlobeAltIcon' },
    { id: 'performance', name: 'Performance', icon: 'BoltIcon' },
    { id: 'accessibility', name: 'Accessibility', icon: 'EyeIcon' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passing': case'passed':
        return 'text-green-500';
      case 'failing': case'failed':
        return 'text-red-500';
      case 'running':
        return 'text-blue-500';
      case 'pending': case'skipped':
        return 'text-gray-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'passing': case'passed':
        return 'bg-green-100 text-green-700';
      case 'failing': case'failed':
        return 'bg-red-100 text-red-700';
      case 'running':
        return 'bg-blue-100 text-blue-700';
      case 'pending': case'skipped':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleRunTests = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      alert('All tests completed!');
    }, 3000);
  };

  const totalTests = testSuites.reduce((sum, suite) => sum + suite.tests, 0);
  const totalPassed = testSuites.reduce((sum, suite) => sum + suite.passed, 0);
  const totalFailed = testSuites.reduce((sum, suite) => sum + suite.failed, 0);
  const passRate = ((totalPassed / totalTests) * 100).toFixed(1);

  return (
    <>
      <Header currentPath="/professional-tools/automated-testing" />
      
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
                  Automated Testing
                </h1>
              </div>
              <p className="font-body text-muted-foreground">
                Run automated tests, check browser compatibility, and monitor performance
              </p>
            </div>
            <button 
              onClick={handleRunTests}
              disabled={isRunning}
              className="px-6 py-2 bg-accent text-white font-body font-medium rounded-md hover:bg-accent/90 transition-all duration-250 shadow-warm-md disabled:opacity-50 disabled:cursor-not-allowed">
              {isRunning ? (
                <>
                  <Icon name="ArrowPathIcon" size={20} className="inline mr-2 animate-spin" />
                  Running Tests...
                </>
              ) : (
                <>
                  <Icon name="PlayIcon" size={20} className="inline mr-2" />
                  Run All Tests
                </>
              )}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Total Tests</span>
                <Icon name="CheckCircleIcon" size={20} className="text-blue-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{totalTests}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Passed</span>
                <Icon name="CheckBadgeIcon" size={20} className="text-green-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-green-500">{totalPassed}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Failed</span>
                <Icon name="XCircleIcon" size={20} className="text-red-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-red-500">{totalFailed}</p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-warm-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body text-muted-foreground">Pass Rate</span>
                <Icon name="ChartBarIcon" size={20} className="text-purple-500" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary">{passRate}%</p>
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
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {testSuites.map((suite) => (
                <div key={suite.id} className="bg-card rounded-lg p-6 shadow-warm-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-heading text-xl font-semibold text-primary">
                          {suite.name}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(suite.status)}`}>
                          {suite.status}
                        </span>
                      </div>
                      <p className="font-body text-sm text-muted-foreground mb-3">
                        {suite.description}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <span>Last run: {suite.lastRun}</span>
                        <span>•</span>
                        <span>Duration: {suite.duration}</span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-accent/10 text-accent font-body text-sm font-medium rounded-md hover:bg-accent hover:text-white transition-all duration-250">
                      <Icon name="PlayIcon" size={16} className="inline mr-1" />
                      Run
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">
                        {suite.passed} / {suite.tests} tests passed
                      </span>
                      <span className="font-medium text-primary">
                        {((suite.passed / suite.tests) * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${(suite.passed / suite.tests) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Test Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 bg-background rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Total</p>
                      <p className="text-xl font-heading font-bold text-primary">{suite.tests}</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-700 mb-1">Passed</p>
                      <p className="text-xl font-heading font-bold text-green-600">{suite.passed}</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-sm text-red-700 mb-1">Failed</p>
                      <p className="text-xl font-heading font-bold text-red-600">{suite.failed}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'browser' && (
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                  Browser Compatibility Matrix
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-body font-medium text-primary">Test Name</th>
                        <th className="text-center py-3 px-4 font-body font-medium text-primary">Chrome</th>
                        <th className="text-center py-3 px-4 font-body font-medium text-primary">Firefox</th>
                        <th className="text-center py-3 px-4 font-body font-medium text-primary">Safari</th>
                        <th className="text-center py-3 px-4 font-body font-medium text-primary">Edge</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testResults.map((result) => (
                        <tr key={result.id} className="border-b border-border">
                          <td className="py-3 px-4 font-body text-primary">{result.name}</td>
                          <td className="text-center py-3 px-4">
                            <Icon 
                              name={result.browser === 'Chrome' && result.status === 'passed' ? 'CheckCircleIcon' : result.browser === 'Chrome' ? 'XCircleIcon' : 'MinusIcon'} 
                              size={20} 
                              className={result.browser === 'Chrome' ? getStatusColor(result.status) : 'text-gray-300'} 
                            />
                          </td>
                          <td className="text-center py-3 px-4">
                            <Icon 
                              name={result.browser === 'Firefox' && result.status === 'passed' ? 'CheckCircleIcon' : result.browser === 'Firefox' ? 'XCircleIcon' : 'MinusIcon'} 
                              size={20} 
                              className={result.browser === 'Firefox' ? getStatusColor(result.status) : 'text-gray-300'} 
                            />
                          </td>
                          <td className="text-center py-3 px-4">
                            <Icon 
                              name={result.browser === 'Safari' && result.status === 'passed' ? 'CheckCircleIcon' : result.browser === 'Safari' ? 'XCircleIcon' : 'MinusIcon'} 
                              size={20} 
                              className={result.browser === 'Safari' ? getStatusColor(result.status) : 'text-gray-300'} 
                            />
                          </td>
                          <td className="text-center py-3 px-4">
                            <Icon 
                              name={result.browser === 'Edge' && result.status === 'passed' ? 'CheckCircleIcon' : result.browser === 'Edge' ? 'XCircleIcon' : 'MinusIcon'} 
                              size={20} 
                              className={result.browser === 'Edge' ? getStatusColor(result.status) : 'text-gray-300'} 
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-4">
                    Test Results
                  </h3>
                  <div className="space-y-3">
                    {testResults.map((result) => (
                      <div key={result.id} className="p-4 bg-background rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body font-medium text-primary">{result.name}</span>
                          <Icon 
                            name={result.status === 'passed' ? 'CheckCircleIcon' : 'XCircleIcon'} 
                            size={20} 
                            className={getStatusColor(result.status)} 
                          />
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{result.browser}</span>
                          <span>•</span>
                          <span>{result.duration}</span>
                        </div>
                        {result.error && (
                          <p className="text-sm text-red-600 mt-2">{result.error}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-4">
                    Browser Support
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Chrome', version: 'Latest', support: 100 },
                      { name: 'Firefox', version: 'Latest', support: 95 },
                      { name: 'Safari', version: '16+', support: 98 },
                      { name: 'Edge', version: 'Latest', support: 100 }
                    ].map((browser) => (
                      <div key={browser.name} className="p-4 bg-background rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-body font-medium text-primary">{browser.name}</p>
                            <p className="text-sm text-muted-foreground">{browser.version}</p>
                          </div>
                          <span className="text-sm font-medium text-primary">{browser.support}%</span>
                        </div>
                        <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent transition-all duration-300"
                            style={{ width: `${browser.support}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Performance Metrics
                </h3>
                <div className="space-y-6">
                  {[
                    { name: 'First Contentful Paint', value: '1.2s', score: 95, color: 'bg-green-500' },
                    { name: 'Largest Contentful Paint', value: '2.1s', score: 88, color: 'bg-green-500' },
                    { name: 'Time to Interactive', value: '3.5s', score: 75, color: 'bg-yellow-500' },
                    { name: 'Total Blocking Time', value: '150ms', score: 92, color: 'bg-green-500' },
                    { name: 'Cumulative Layout Shift', value: '0.05', score: 98, color: 'bg-green-500' }
                  ].map((metric) => (
                    <div key={metric.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-body font-medium text-primary">{metric.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground">{metric.value}</span>
                          <span className="text-sm font-medium text-primary">{metric.score}</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className={`h-full ${metric.color} transition-all duration-300`}
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                    Overall Score
                  </h3>
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative w-32 h-32">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="#10B981"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${89.6 * 3.52} ${352 - 89.6 * 3.52}`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-heading font-bold text-primary">89</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-center font-body text-muted-foreground">
                    Good performance. Continue optimizing for better results.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-xl font-semibold text-primary mb-4">
                    Recommendations
                  </h3>
                  <div className="space-y-3">
                    {[
                      'Optimize images with next-gen formats',
                      'Reduce JavaScript execution time',
                      'Minimize main-thread work',
                      'Enable text compression'
                    ].map((rec, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                        <Icon name="LightBulbIcon" size={20} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-body text-primary">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-6 shadow-warm-md">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6">
                  Accessibility Audit
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="p-6 bg-green-50 rounded-lg text-center">
                    <Icon name="CheckCircleIcon" size={32} className="text-green-500 mx-auto mb-2" />
                    <p className="text-3xl font-heading font-bold text-green-600 mb-1">12</p>
                    <p className="text-sm text-green-700">Passed</p>
                  </div>
                  <div className="p-6 bg-yellow-50 rounded-lg text-center">
                    <Icon name="ExclamationTriangleIcon" size={32} className="text-yellow-500 mx-auto mb-2" />
                    <p className="text-3xl font-heading font-bold text-yellow-600 mb-1">3</p>
                    <p className="text-sm text-yellow-700">Warnings</p>
                  </div>
                  <div className="p-6 bg-red-50 rounded-lg text-center">
                    <Icon name="XCircleIcon" size={32} className="text-red-500 mx-auto mb-2" />
                    <p className="text-3xl font-heading font-bold text-red-600 mb-1">1</p>
                    <p className="text-sm text-red-700">Errors</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                    <div className="flex items-start gap-3">
                      <Icon name="XCircleIcon" size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-body font-semibold text-red-900 mb-1">
                          Missing alt attributes on images
                        </h4>
                        <p className="text-sm text-red-700 mb-2">
                          3 images are missing alternative text descriptions
                        </p>
                        <code className="text-xs bg-red-100 px-2 py-1 rounded text-red-900">
                          &lt;img src="hero.jpg" /&gt;
                        </code>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                    <div className="flex items-start gap-3">
                      <Icon name="ExclamationTriangleIcon" size={20} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-body font-semibold text-yellow-900 mb-1">
                          Low color contrast ratios
                        </h4>
                        <p className="text-sm text-yellow-700 mb-2">
                          Some text elements don't meet WCAG AA standards
                        </p>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-yellow-900">Contrast ratio: 3.2:1</span>
                          <span className="text-yellow-900">Required: 4.5:1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                    <div className="flex items-start gap-3">
                      <Icon name="CheckCircleIcon" size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-body font-semibold text-green-900 mb-1">
                          Proper heading hierarchy
                        </h4>
                        <p className="text-sm text-green-700">
                          All headings follow proper semantic structure (h1 → h2 → h3)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-4">
                    WCAG Compliance
                  </h3>
                  <div className="space-y-3">
                    {[
                      { level: 'WCAG 2.1 Level A', score: 95 },
                      { level: 'WCAG 2.1 Level AA', score: 82 },
                      { level: 'WCAG 2.1 Level AAA', score: 68 }
                    ].map((standard) => (
                      <div key={standard.level}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-body text-sm text-primary">{standard.level}</span>
                          <span className="text-sm font-medium text-primary">{standard.score}%</span>
                        </div>
                        <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              standard.score >= 80 ? 'bg-green-500' : 'bg-yellow-500'
                            }`}
                            style={{ width: `${standard.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-lg p-6 shadow-warm-md">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-4">
                    Screen Reader Support
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: 'ARIA Labels', status: 'passed' },
                      { name: 'Landmark Regions', status: 'passed' },
                      { name: 'Form Labels', status: 'failed' },
                      { name: 'Button Text', status: 'passed' }
                    ].map((item) => (
                      <div key={item.name} className="flex items-center justify-between p-3 bg-background rounded-lg">
                        <span className="font-body text-primary">{item.name}</span>
                        <Icon 
                          name={item.status === 'passed' ? 'CheckCircleIcon' : 'XCircleIcon'} 
                          size={20} 
                          className={getStatusColor(item.status)} 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AutomatedTestingPage;