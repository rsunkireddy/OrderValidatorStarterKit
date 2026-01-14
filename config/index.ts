import defaultConfig from './default';

// Determine the environment (default to 'development' if not set)
const env = process.env.NODE_ENV || 'development';

// Environment-specific configurations
const envConfigs: Record<string, any> = {
  development: {},
  staging: {},
  production: {
    fraudValidationApi: {
      url: 'https://api-internal.twmlabs.com/fraud/kiboforter-forter/v1/kibovalidations'
    }
  }
};

// Merge configurations
const config = {
  ...defaultConfig,
  ...(envConfigs[env] || {})
};

export default config;
