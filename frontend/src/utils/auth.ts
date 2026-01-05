import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';

// Encryption key for cookies (in production, use environment variable)
const ENCRYPTION_KEY = 'simba-beer-secret-key-2025';

// Cookie names
const AUTH_TOKEN_COOKIE = 'simba_auth_token';
const USER_DATA_COOKIE = 'simba_user_data';

/**
 * Encrypt data using SHA256
 */
export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, ENCRYPTION_KEY).toString();
};

/**
 * Decrypt data
 */
export const decryptData = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

/**
 * Store authentication token in encrypted cookie
 */
export const setAuthToken = (token: string, rememberMe: boolean = false): void => {
  const encrypted = encryptData(token);
  const expires = rememberMe ? 30 : 1; // 30 days if remember me, else 1 day
  
  Cookies.set(AUTH_TOKEN_COOKIE, encrypted, {
    expires,
    secure: true,
    sameSite: 'strict',
  });
};

/**
 * Get authentication token from cookie
 */
export const getAuthToken = (): string | null => {
  const encrypted = Cookies.get(AUTH_TOKEN_COOKIE);
  if (!encrypted) return null;
  
  try {
    return decryptData(encrypted);
  } catch (error) {
    console.error('Error decrypting auth token:', error);
    return null;
  }
};

/**
 * Store user data in encrypted cookie
 */
export const setUserData = (userData: object): void => {
  const encrypted = encryptData(JSON.stringify(userData));
  
  Cookies.set(USER_DATA_COOKIE, encrypted, {
    expires: 1,
    secure: true,
    sameSite: 'strict',
  });
};

/**
 * Get user data from cookie
 */
export const getUserData = (): object | null => {
  const encrypted = Cookies.get(USER_DATA_COOKIE);
  if (!encrypted) return null;
  
  try {
    const decrypted = decryptData(encrypted);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Error decrypting user data:', error);
    return null;
  }
};

/**
 * Clear all authentication data
 */
export const clearAuth = (): void => {
  Cookies.remove(AUTH_TOKEN_COOKIE);
  Cookies.remove(USER_DATA_COOKIE);
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return getAuthToken() !== null;
};
