const generatePassword = require('./index.js');

console.log('🔐 Comprehensive Testing for samlibs-generate-password library...\n');

let testsPassed = 0;
let testsTotal = 0;

function runTest(testName, testFunction) {
  testsTotal++;
  console.log(`${testsTotal}. ${testName}:`);
  try {
    const result = testFunction();
    if (result) {
      testsPassed++;
      console.log(`   ✅ Test passed\n`);
    } else {
      console.log(`   ❌ Test failed\n`);
    }
  } catch (error) {
    console.log(`   ❌ Test failed with error: ${error.message}\n`);
  }
}

// Test 1: Default password generation
runTest('Default password generation', () => {
  const password = generatePassword();
  console.log(`   Generated: ${password}`);
  console.log(`   Length: ${password.length}`);
  return password.length === 12 && typeof password === 'string';
});

// Test 2: Custom length
runTest('Custom length (20 characters)', () => {
  const password = generatePassword({ length: 20 });
  console.log(`   Generated: ${password}`);
  console.log(`   Length: ${password.length}`);
  return password.length === 20;
});

// Test 3: Multiple passwords
runTest('Multiple passwords (quantity: 5)', () => {
  const passwords = generatePassword({ length: 8, quantity: 5 });
  console.log(`   Generated: ${JSON.stringify(passwords)}`);
  console.log(`   Count: ${passwords.length}`);
  return Array.isArray(passwords) && passwords.length === 5 && passwords.every(p => p.length === 8);
});

// Test 4: Only lowercase letters
runTest('Only lowercase letters', () => {
  const password = generatePassword({
    length: 15,
    lowercase: true,
    uppercase: false,
    numbers: false,
    special: false
  });
  console.log(`   Generated: ${password}`);
  const hasOnlyLowercase = /^[a-z]+$/.test(password);
  console.log(`   Contains only lowercase: ${hasOnlyLowercase}`);
  return hasOnlyLowercase && password.length === 15;
});

// Test 5: Only uppercase letters
runTest('Only uppercase letters', () => {
  const password = generatePassword({
    length: 12,
    lowercase: false,
    uppercase: true,
    numbers: false,
    special: false
  });
  console.log(`   Generated: ${password}`);
  const hasOnlyUppercase = /^[A-Z]+$/.test(password);
  console.log(`   Contains only uppercase: ${hasOnlyUppercase}`);
  return hasOnlyUppercase && password.length === 12;
});

// Test 6: Numbers only
runTest('Numbers only', () => {
  const password = generatePassword({
    length: 10,
    lowercase: false,
    uppercase: false,
    numbers: true,
    special: false
  });
  console.log(`   Generated: ${password}`);
  const hasOnlyNumbers = /^[0-9]+$/.test(password);
  console.log(`   Contains only numbers: ${hasOnlyNumbers}`);
  return hasOnlyNumbers && password.length === 10;
});

// Test 7: Special characters only
runTest('Special characters only', () => {
  const password = generatePassword({
    length: 8,
    lowercase: false,
    uppercase: false,
    numbers: false,
    special: true
  });
  console.log(`   Generated: ${password}`);
  const hasOnlySpecial = /^[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]+$/.test(password);
  console.log(`   Contains only special chars: ${hasOnlySpecial}`);
  return hasOnlySpecial && password.length === 8;
});

// Test 8: Mixed character sets
runTest('Mixed character sets (lowercase + numbers)', () => {
  const password = generatePassword({
    length: 16,
    lowercase: true,
    uppercase: false,
    numbers: true,
    special: false
  });
  console.log(`   Generated: ${password}`);
  const hasMixed = /^[a-z0-9]+$/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  console.log(`   Valid format: ${hasMixed}, Has lowercase: ${hasLower}, Has numbers: ${hasNumber}`);
  return hasMixed && password.length === 16;
});

// Test 9: Character exclusion
runTest('Character exclusion (exclude 0, O, l, 1, I)', () => {
  const password = generatePassword({
    length: 30,
    exclude: ['0', 'O', 'l', '1', 'I']
  });
  console.log(`   Generated: ${password}`);
  const hasExcludedChars = /[0Ol1I]/.test(password);
  console.log(`   Contains excluded chars: ${hasExcludedChars}`);
  return !hasExcludedChars && password.length === 30;
});

// Test 10: Large exclusion list
runTest('Large exclusion list', () => {
  const password = generatePassword({
    length: 20,
    exclude: ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U', '0', '1', '2']
  });
  console.log(`   Generated: ${password}`);
  const hasExcludedChars = /[aeiouAEIOU012]/.test(password);
  console.log(`   Contains excluded chars: ${hasExcludedChars}`);
  return !hasExcludedChars && password.length === 20;
});

// Test 11: Minimum length (1 character)
runTest('Minimum length (1 character)', () => {
  const password = generatePassword({ length: 1 });
  console.log(`   Generated: ${password}`);
  console.log(`   Length: ${password.length}`);
  return password.length === 1 && typeof password === 'string';
});

// Test 12: Maximum realistic length
runTest('Large length (100 characters)', () => {
  const password = generatePassword({ length: 100 });
  console.log(`   Generated: ${password.substring(0, 50)}... (showing first 50 chars)`);
  console.log(`   Length: ${password.length}`);
  return password.length === 100;
});

// Test 13: Single password vs array return
runTest('Single password return type', () => {
  const password = generatePassword({ quantity: 1 });
  console.log(`   Generated: ${password}`);
  console.log(`   Type: ${typeof password}`);
  return typeof password === 'string';
});

runTest('Multiple passwords return type', () => {
  const passwords = generatePassword({ quantity: 2 });
  console.log(`   Generated: ${JSON.stringify(passwords)}`);
  console.log(`   Type: ${Array.isArray(passwords) ? 'array' : typeof passwords}`);
  return Array.isArray(passwords) && passwords.length === 2;
});

// Test 14: Error handling - no character sets enabled
runTest('Error handling (no character sets)', () => {
  try {
    generatePassword({
      lowercase: false,
      uppercase: false,
      numbers: false,
      special: false
    });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'At least one character set must be enabled';
  }
});

// Test 15: Error handling - invalid length
runTest('Error handling (invalid length: 0)', () => {
  try {
    generatePassword({ length: 0 });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'Password length must be at least 1';
  }
});

runTest('Error handling (negative length)', () => {
  try {
    generatePassword({ length: -5 });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'Password length must be at least 1';
  }
});

// Test 16: Error handling - invalid quantity
runTest('Error handling (invalid quantity: 0)', () => {
  try {
    generatePassword({ quantity: 0 });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'Quantity must be at least 1';
  }
});

// Test 17: Error handling - invalid exclude parameter
runTest('Error handling (invalid exclude parameter)', () => {
  try {
    generatePassword({ exclude: 'not-an-array' });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'Exclude must be an array';
  }
});

// Test 18: Error handling - all characters excluded
runTest('Error handling (all characters excluded)', () => {
  try {
    generatePassword({
      length: 5,
      lowercase: true,
      uppercase: false,
      numbers: false,
      special: false,
      exclude: ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
    });
    return false; // Should not reach here
  } catch (error) {
    console.log(`   Error caught: ${error.message}`);
    return error.message === 'No characters available after exclusion';
  }
});

// Test 19: Performance test
runTest('Performance test (10,000 passwords)', () => {
  const startTime = Date.now();
  const passwords = generatePassword({ length: 12, quantity: 10000 });
  const endTime = Date.now();
  const duration = endTime - startTime;
  console.log(`   Generated 10,000 passwords in ${duration}ms`);
  console.log(`   Average: ${(duration/10000).toFixed(4)}ms per password`);
  console.log(`   Count: ${passwords.length}`);
  return passwords.length === 10000 && duration < 5000; // Should be fast
});

// Test 20: Randomness test
runTest('Randomness test (uniqueness)', () => {
  const passwords = generatePassword({ length: 16, quantity: 1000 });
  const uniquePasswords = new Set(passwords);
  const uniqueCount = uniquePasswords.size;
  const duplicateCount = passwords.length - uniqueCount;
  console.log(`   Generated: 1000 passwords`);
  console.log(`   Unique: ${uniqueCount}`);
  console.log(`   Duplicates: ${duplicateCount}`);
  console.log(`   Uniqueness rate: ${(uniqueCount/1000*100).toFixed(2)}%`);
  return uniqueCount > 990; // Should have very few duplicates
});

// Test 21: Edge cases
runTest('Empty exclude array', () => {
  const password = generatePassword({ exclude: [] });
  console.log(`   Generated: ${password}`);
  return password.length === 12;
});

runTest('Boolean edge cases', () => {
  const password1 = generatePassword({ lowercase: undefined, uppercase: true });
  const password2 = generatePassword({ numbers: null, special: true });
  console.log(`   Generated with undefined: ${password1}`);
  console.log(`   Generated with null: ${password2}`);
  return password1.length === 12 && password2.length === 12;
});

// Final results
console.log('=' .repeat(60));
console.log(`� COMPREHENSIVE TEST RESULTS:`);
console.log(`   Tests Passed: ${testsPassed}/${testsTotal}`);
console.log(`   Success Rate: ${(testsPassed/testsTotal*100).toFixed(2)}%`);

if (testsPassed === testsTotal) {
  console.log(`\n🎉 ALL TESTS PASSED! Library is production-ready!`);
  console.log(`\n📦 Ready for publishing:`);
  console.log(`   1. Create GitHub repository`);
  console.log(`   2. Push code to GitHub`);
  console.log(`   3. Run: npm publish`);
} else {
  console.log(`\n⚠️  Some tests failed. Please review and fix issues before publishing.`);
}