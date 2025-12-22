/**
 * Environment variable validation and access utility
 * Ensures all required environment variables are present and valid
 */

interface EnvConfig {
  // Application
  nodeEnv: string;
  appName: string;
  appVersion: string;
  appUrl: string;
  
  // Feature flags
  enableAnalytics: boolean;
  enableErrorReporting: boolean;
  enableRateLimiting: boolean;
  
  // Optional integrations
  supabase?: {
    url: string;
    anonKey: string;
  };
  
  // API keys (optional)
  openaiKey?: string;
  geminiKey?: string;
  anthropicKey?: string;
  perplexityKey?: string;
  
  // Analytics (optional)
  googleAnalyticsId?: string;
  adsenseId?: string;
}

class Environment {
  private config: EnvConfig;
  private validated: boolean = false;

  constructor() {
    this.config = this.loadConfig();
    this.validate();
  }

  private loadConfig(): EnvConfig {
    return {
      // Application
      nodeEnv: process.env.NODE_ENV || 'development',
      appName: process.env.NEXT_PUBLIC_APP_NAME || 'Landing Page Generator',
      appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      
      // Feature flags
      enableAnalytics: process.env.ENABLE_ANALYTICS === 'true',
      enableErrorReporting: process.env.ENABLE_ERROR_REPORTING === 'true',
      enableRateLimiting: process.env.ENABLE_RATE_LIMITING !== 'false',
      
      // Optional integrations
      supabase: process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ? {
            url: process.env.NEXT_PUBLIC_SUPABASE_URL,
            anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          }
        : undefined,
      
      // API keys
      openaiKey: process.env.OPENAI_API_KEY,
      geminiKey: process.env.GEMINI_API_KEY,
      anthropicKey: process.env.ANTHROPIC_API_KEY,
      perplexityKey: process.env.PERPLEXITY_API_KEY,
      
      // Analytics
      googleAnalyticsId: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID,
      adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID,
    };
  }

  private validate(): void {
    const errors: string[] = [];

    // Validate required variables
    if (!this.config.nodeEnv) {
      errors.push('NODE_ENV is required');
    }

    // Validate production requirements
    if (this.isProduction()) {
      if (!this.config.appUrl || this.config.appUrl.includes('localhost')) {
        errors.push('NEXT_PUBLIC_APP_URL must be set to production URL');
      }
    }

    if (errors.length > 0) {
      console.error('Environment validation errors:', errors);
      if (this.isProduction()) {
        throw new Error(`Environment validation failed:\n${errors.join('\n')}`);
      }
    }

    this.validated = true;
  }

  // Getters
  get<K extends keyof EnvConfig>(key: K): EnvConfig[K] {
    if (!this.validated) {
      throw new Error('Environment not validated');
    }
    return this.config[key];
  }

  // Helper methods
  isProduction(): boolean {
    return this.config.nodeEnv === 'production';
  }

  isDevelopment(): boolean {
    return this.config.nodeEnv === 'development';
  }

  hasSupabase(): boolean {
    return !!this.config.supabase;
  }

  hasOpenAI(): boolean {
    return !!this.config.openaiKey;
  }

  hasAnalytics(): boolean {
    return this.config.enableAnalytics && !!this.config.googleAnalyticsId;
  }

  // Get all config (for debugging in development)
  getAll(): EnvConfig {
    if (this.isProduction()) {
      throw new Error('Cannot access all config in production');
    }
    return { ...this.config };
  }
}

// Export singleton instance
export const env = new Environment();
export default env;