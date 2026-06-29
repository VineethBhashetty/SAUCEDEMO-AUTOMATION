/**
 * Environment Configuration Manager
 * Manages environment-specific settings for different deployment stages
 */

class EnvironmentConfig {
  private environment: string;
  private readonly envVars: Record<string, string>;

  constructor() {
    // Load environment or use default
    this.environment = process.env.ENVIRONMENT || 'local';
    this.envVars = process.env as Record<string, string>;
  }

  /**
   * Get the base URL based on the current environment
   */
  getBaseUrl(): string {
    switch (this.environment) {
      case 'staging':
        return this.envVars['STAGING_URL'] || 'https://staging-saucedemo.com/';
      case 'prod':
        return this.envVars['PROD_URL'] || 'https://www.saucedemo.com/';
      case 'local':
      default:
        return this.envVars['LOCAL_URL'] || 'https://www.saucedemo.com/';
    }
  }

  /**
   * Get the current environment name
   */
  getEnvironment(): string {
    return this.environment;
  }

  /**
   * Get timeout values by type
   */
  getTimeout(type: 'short' | 'medium' | 'long'): number {
    const timeouts = {
      short: parseInt(this.envVars['TIMEOUT_SHORT'] || '2000'),
      medium: parseInt(this.envVars['TIMEOUT_MEDIUM'] || '5000'),
      long: parseInt(this.envVars['TIMEOUT_LONG'] || '10000'),
    };
    return timeouts[type];
  }

  /**
   * Get headless mode setting
   */
  isHeadless(): boolean {
    return this.envVars['HEADLESS'] === 'true';
  }

  /**
   * Get slow motion delay
   */
  getSlowMo(): number {
    return parseInt(this.envVars['SLOW_MO'] || '3000');
  }

  /**
   * Get default username
   */
  getUsername(): string {
    return this.envVars['DEFAULT_USERNAME'] || 'standard_user';
  }

  /**
   * Get default password
   */
  getPassword(): string {
    return this.envVars['DEFAULT_PASSWORD'] || 'secret_sauce';
  }
}

export const config = new EnvironmentConfig();
