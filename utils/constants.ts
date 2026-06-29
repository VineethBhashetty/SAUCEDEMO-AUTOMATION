/**
 * Constants for SauceDemo Application
 */

export const BASE_URL = 'https://www.saucedemo.com/';

export const VALID_CREDENTIALS = {
  username: 'standard_user',
  password: 'secret_sauce',
};

export const INVALID_CREDENTIALS = {
  username: 'invalid_user',
  password: 'invalid_pass',
};

export const LOCKED_USER = {
  username: 'locked_out_user',
  password: 'secret_sauce',
};

export const TIMEOUTS = {
  short: 2000,
  medium: 5000,
  long: 10000,
};

export const TEST_MESSAGES = {
  loginSuccess: 'Login successful',
  loginFailed: 'Login failed',
  invalidCredentials: 'Username and password do not match any user in this service',
  lockedAccount: 'Sorry, this user has been locked out.',
};
