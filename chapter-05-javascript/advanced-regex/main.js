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

console.log('--- Curly Brace Quantifiers ---');
const phoneRegex = /^\d{4}-\d{7}$/;
console.log('Testing "1234-5678901":', phoneRegex.test('1234-5678901'));
console.log('Testing "123-5678901":', phoneRegex.test('123-5678901'));

console.log('\n--- Character Sets and Ranges ---');
const charSetRegex = /[a-zA-Z0-9_]/;
console.log('Testing "a" in "[a-zA-Z0-9_]":', charSetRegex.test('a'));
console.log('Testing "$" in "[a-zA-Z0-9_]":', charSetRegex.test('$'));

console.log('\n--- Character Classes ---');
const digitRegex = /\d/;
console.log('Testing "5" in "\\d":', digitRegex.test('5'));
const nonWordRegex = /\W/;
console.log('Testing "@" in "\\W":', nonWordRegex.test('@'));

console.log('\n--- Email Validation Example ---');
const emailRegex = /^\w{3,}@\w{3,}\.\w{3,}$/;
console.log('Testing "user@example.com":', emailRegex.test('user@example.com'));
console.log('Testing "us@ex.com":', emailRegex.test('us@ex.com'));
