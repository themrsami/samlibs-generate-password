export interface PasswordOptions {
  /** Length of each password (default: 12) */
  length?: number;
  /** Number of passwords to generate (default: 1) */
  quantity?: number;
  /** Include lowercase letters (default: true) */
  lowercase?: boolean;
  /** Include uppercase letters (default: true) */
  uppercase?: boolean;
  /** Include numbers (default: true) */
  numbers?: boolean;
  /** Include special characters (default: true) */
  special?: boolean;
  /** Array of characters to exclude (default: []) */
  exclude?: string[];
}

/**
 * Generate secure random passwords with customizable options
 * @param options - Configuration object
 * @returns Generated password(s) - string if quantity is 1, array if quantity > 1
 */
declare function generatePassword(options?: PasswordOptions): string | string[];

export = generatePassword;