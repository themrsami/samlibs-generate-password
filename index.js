/**
 * Generate secure random passwords with customizable options
 * @param {Object} options - Configuration object
 * @param {number} options.length - Length of each password (default: 12)
 * @param {number} options.quantity - Number of passwords to generate (default: 1)
 * @param {boolean} options.lowercase - Include lowercase letters (default: true)
 * @param {boolean} options.uppercase - Include uppercase letters (default: true)
 * @param {boolean} options.numbers - Include numbers (default: true)
 * @param {boolean} options.special - Include special characters (default: true)
 * @param {Array<string>} options.exclude - Array of characters to exclude (default: [])
 * @returns {string|Array<string>} Generated password(s)
 */
function generatePassword(options = {}) {
  // Default configuration
  const config = {
    length: 12,
    quantity: 1,
    lowercase: true,
    uppercase: true,
    numbers: true,
    special: true,
    exclude: [],
    ...options
  };

  // Validate inputs
  if (config.length < 1) throw new Error('Password length must be at least 1');
  if (config.quantity < 1) throw new Error('Quantity must be at least 1');
  if (!Array.isArray(config.exclude)) throw new Error('Exclude must be an array');

  // Character sets - optimized for performance
  const sets = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
    special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  // Build character pool
  let chars = '';
  if (config.lowercase) chars += sets.lowercase;
  if (config.uppercase) chars += sets.uppercase;
  if (config.numbers) chars += sets.numbers;
  if (config.special) chars += sets.special;

  // Check if any character set is enabled
  if (!chars) throw new Error('At least one character set must be enabled');

  // Remove excluded characters efficiently
  if (config.exclude.length > 0) {
    const excludeSet = new Set(config.exclude);
    chars = chars.split('').filter(char => !excludeSet.has(char)).join('');
  }

  // Check if there are enough characters after exclusion
  if (!chars) throw new Error('No characters available after exclusion');
  if (chars.length < config.length) {
    console.warn('Available characters are less than password length. Some characters may repeat.');
  }

  // Generate password(s)
  const passwords = [];
  const charsLength = chars.length;

  for (let i = 0; i < config.quantity; i++) {
    let password = '';
    
    // Use crypto.getRandomValues for better randomness if available
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const array = new Uint32Array(config.length);
      crypto.getRandomValues(array);
      for (let j = 0; j < config.length; j++) {
        password += chars[array[j] % charsLength];
      }
    } else {
      // Fallback to Math.random for Node.js environments without crypto
      for (let j = 0; j < config.length; j++) {
        password += chars[Math.floor(Math.random() * charsLength)];
      }
    }
    
    passwords.push(password);
  }

  // Return single password or array based on quantity
  return config.quantity === 1 ? passwords[0] : passwords;
}

module.exports = generatePassword;