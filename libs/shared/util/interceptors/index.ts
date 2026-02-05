// Export shared interceptors
// Interceptors are typically defined in the app's core module
// This file serves as a placeholder for shared interceptor utilities

export interface RetryConfig {
  maxRetries: number;
  delay: number;
  excludedStatusCodes: number[];
}

export const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  delay: 1000,
  excludedStatusCodes: [400, 401, 403, 404, 422],
};
