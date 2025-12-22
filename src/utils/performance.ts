interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private enabled: boolean;

  constructor() {
    this.enabled = process.env.ENABLE_PERFORMANCE_MONITORING !== 'false';
  }

  // Measure page load performance
  measurePageLoad(): void {
    if (!this.enabled || typeof window === 'undefined') return;

    try {
      window.addEventListener('load', () => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        
        if (navigation) {
          this.recordMetric('page_load_time', navigation.loadEventEnd - navigation.fetchStart);
          this.recordMetric('dom_content_loaded', navigation.domContentLoadedEventEnd - navigation.fetchStart);
          this.recordMetric('time_to_interactive', navigation.domInteractive - navigation.fetchStart);
        }
      });
    } catch (error) {
      console.error('Failed to measure page load:', error);
    }
  }

  // Measure component render time
  measureRender(componentName: string, callback: () => void): void {
    if (!this.enabled) {
      callback();
      return;
    }

    const startTime = performance.now();
    callback();
    const endTime = performance.now();
    
    this.recordMetric(`render_${componentName}`, endTime - startTime);
  }

  // Measure async operation
  async measureAsync<T>(name: string, operation: () => Promise<T>): Promise<T> {
    if (!this.enabled) {
      return operation();
    }

    const startTime = performance.now();
    try {
      const result = await operation();
      const endTime = performance.now();
      this.recordMetric(name, endTime - startTime);
      return result;
    } catch (error) {
      const endTime = performance.now();
      this.recordMetric(`${name}_error`, endTime - startTime);
      throw error;
    }
  }

  // Record a custom metric
  recordMetric(name: string, value: number): void {
    if (!this.enabled) return;

    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: Date.now(),
    };

    this.metrics.push(metric);

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`⚡ Performance: ${name} = ${value.toFixed(2)}ms`);
    }

    // Send to analytics service in production
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(metric);
    }
  }

  // Get Core Web Vitals
  measureWebVitals(): void {
    if (!this.enabled || typeof window === 'undefined') return;

    try {
      // Largest Contentful Paint (LCP)
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        this.recordMetric('lcp', lastEntry.renderTime || lastEntry.loadTime);
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay (FID)
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.recordMetric('fid', entry.processingStart - entry.startTime);
        });
      }).observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        this.recordMetric('cls', clsValue);
      }).observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.error('Failed to measure web vitals:', error);
    }
  }

  // Send metrics to analytics service
  private sendToAnalytics(metric: PerformanceMetric): void {
    try {
      // Send to Google Analytics or custom analytics service
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'performance_metric', {
          metric_name: metric.name,
          value: Math.round(metric.value),
          metric_category: 'performance',
        });
      }

      // Send to custom analytics endpoint
      // fetch('/api/analytics/performance', {
      //   method: 'POST',
      //   body: JSON.stringify(metric),
      // });
    } catch (error) {
      console.error('Failed to send metric to analytics:', error);
    }
  }

  // Get all recorded metrics
  getMetrics(): PerformanceMetric[] {
    return [...this.metrics];
  }

  // Clear metrics
  clear(): void {
    this.metrics = [];
  }
}

export const performanceMonitor = new PerformanceMonitor();
export default performanceMonitor;