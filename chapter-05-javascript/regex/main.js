// Helper script to redirect console.log to the UI
(function () {
    const output = document.getElementById('output');
    const oldLog = console.log;
    console.log = function (...args) {
        oldLog.apply(console, args);
        const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg).join(' ');
        output.textContent += message + '\n';
    };
})();

// JavaScript Regular Expressions (Regex)

console.log('=== Introduction to Regular Expressions ===');

// Creating and Testing a Simple Regex
const myStr = 'Hello world';
const myRegex = /Hello/;
const result = myRegex.test(myStr);

console.log('String:', myStr);
console.log('Regex pattern: /Hello/');
console.log('Test result:', result); // true

// Case sensitivity demonstration
console.log('\n--- Case Sensitivity ---');
const myRegex2 = /hello/; // Note the lowercase 'h'
const result2 = myRegex2.test(myStr);
console.log('Pattern /hello/ against "Hello world":', result2); // false

// Special Characters: Anchors
console.log('\n--- Anchor Characters ---');

// ^ - Start of string
const myStr2 = 'world peace';
const startRegex = /^world/;
console.log('"world peace" starts with "world":', startRegex.test(myStr2)); // true
console.log('"Hello world" starts with "world":', startRegex.test('Hello world')); // false

// $ - End of string
const endRegex = /world$/;
console.log('"Hello world" ends with "world":', endRegex.test('Hello world')); // true
console.log('"world peace" ends with "world":', endRegex.test('world peace')); // false

// Combined anchors - exact match
const myStr3 = 'test123';
const exactRegex = /^test123$/;
console.log('Exact match "test123":', exactRegex.test(myStr3)); // true
console.log('Exact match "test1234":', exactRegex.test('test1234')); // false

// Quantifiers
console.log('\n--- Quantifiers ---');

// ? - Zero or one occurrence
const colorRegex = /colou?r/;
console.log('American "color":', colorRegex.test('color')); // true
console.log('British "colour":', colorRegex.test('colour')); // true
console.log('Invalid "colouur":', colorRegex.test('colouur')); // false

// . - Any character
const dotRegex = /colo.r/;
console.log('Any character between "colo" and "r":');
console.log('  "color":', dotRegex.test('color')); // true
console.log('  "coloxr":', dotRegex.test('coloxr')); // true
console.log('  "colo#r":', dotRegex.test('colo#r')); // true

// + - One or more occurrences
const plusRegex = /colo.+r/;
console.log('One or more characters: "coloooooour":', plusRegex.test('coloooooour')); // true

// Advanced Patterns
console.log('\n--- Advanced Patterns ---');

// Phone number pattern: 4 digits, hyphen, 7 digits
const phoneRegex = /^\d{4}-\d{7}$/;
console.log('Phone pattern "1234-5678901":', phoneRegex.test('1234-5678901')); // true
console.log('Phone pattern "123-5678901":', phoneRegex.test('123-5678901')); // false

// Optional hyphen in phone number
const phoneOptionalRegex = /^\d{4}-?\d{7}$/;
console.log('Optional hyphen "12345678901":', phoneOptionalRegex.test('12345678901')); // true
console.log('Optional hyphen "1234-5678901":', phoneOptionalRegex.test('1234-5678901')); // true

// Character Classes
console.log('\n--- Character Classes ---');

// \d - Any digit (0-9)
const digitRegex = /\d+/;
console.log('Contains digits "abc123def":', digitRegex.test('abc123def')); // true

// \w - Any word character (a-z, A-Z, 0-9, _)
const wordRegex = /\w+/;
console.log('Contains word chars "hello_world123":', wordRegex.test('hello_world123')); // true

// \s - Any whitespace
const spaceRegex = /\s/;
console.log('Contains whitespace "hello world":', spaceRegex.test('hello world')); // true
console.log('Contains whitespace "helloworld":', spaceRegex.test('helloworld')); // false

// Email Validation Example
console.log('\n--- Email Validation ---');
const myEmail = 'user@example.com';
const emailRegex = /^\w{3,}@\w{3,}\.\w{3,}$/;
const emailResult = emailRegex.test(myEmail);
console.log(`Email "${myEmail}" is valid:`, emailResult); // true

// Test more email examples
const emails = ['test@domain.com', 'user@site.org', 'ab@cd.ef', 'invalid-email'];
console.log('Testing multiple emails:');
emails.forEach(email => {
    console.log(`  ${email}: ${emailRegex.test(email)}`);
});

// Using regex with string methods
console.log('\n--- Regex with String Methods ---');

const text = 'The year 2024 was great, but 2025 will be better!';

// match() - returns array of matches
const yearMatches = text.match(/\d{4}/g); // g flag for global search
console.log('Years found:', yearMatches); // ['2024', '2025']

// replace() - replace matches with new text
const updatedText = text.replace(/\d{4}/g, 'YEAR');
console.log('Replaced text:', updatedText);

// search() - returns position of first match
const position = text.search(/\d{4}/);
console.log('First year position:', position);

// split() - split string using regex
const sentence = 'apple,banana;orange:grape';
const fruits = sentence.split(/[,;:]/);
console.log('Split fruits:', fruits);

// Practical Examples
console.log('\n--- Practical Examples ---');

// Validate username (letters, numbers, underscore, 3-16 chars)
const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
const usernames = ['user123', 'test_user', 'ab', 'this_is_too_long_username', 'valid_name'];
console.log('Username validation:');
usernames.forEach(username => {
    console.log(`  ${username}: ${usernameRegex.test(username)}`);
});

// Extract all words from text
const paragraph = 'JavaScript is amazing! It makes web development fun.';
const words = paragraph.match(/\b\w+\b/g);
console.log('Words extracted:', words);

// Remove all non-alphanumeric characters
const messyText = 'Hello!@# World$%^ 123';
const cleanText = messyText.replace(/[^a-zA-Z0-9\s]/g, '');
console.log('Cleaned text:', cleanText);

// Validate hex color code
const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;
const colors = ['#FF5733', '#123abc', '#GGG111', '#12345', '#FFFFFF'];
console.log('Hex color validation:');
colors.forEach(color => {
    console.log(`  ${color}: ${hexColorRegex.test(color)}`);
});

console.log('\n--- Summary ---');
console.log('Regular expressions are powerful for:');
console.log('- Pattern matching and validation');
console.log('- Text search and replacement');
console.log('- Data extraction and parsing');
console.log('- Input sanitization and formatting');
