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

// Declaring and Using Numbers

const integer = 42;
const decimal = 3.14159;
const negative = -17;
const zero = 0;

console.log('Integer:', integer);
console.log('Decimal:', decimal);
console.log('Negative:', negative);
console.log('Zero:', zero);

// Scientific notation
const scientific = 2.5e6; // 2.5 * 10^6 = 2500000
const smallScientific = 1.23e-4; // 0.000123

console.log('Scientific notation (2.5e6):', scientific);
console.log('Small scientific (1.23e-4):', smallScientific);

// Special number values
console.log('\nSpecial values:');
console.log('Infinity:', Infinity);
console.log('Negative Infinity:', -Infinity);
console.log('NaN (Not a Number):', NaN);

// Number Primitives vs. Number Objects
const primitiveNumber = 42;
const objectNumber = new Number(42);

console.log('\nPrimitive vs Object:');
console.log('Primitive number:', typeof primitiveNumber);
console.log('Object number:', typeof objectNumber);
console.log('Are they equal? (==)', primitiveNumber == objectNumber);
console.log('Are they strictly equal? (===)', primitiveNumber === objectNumber);

// Converting Numbers to Strings
const num = 123.456;

console.log('\nConverting to strings:');
console.log('toString():', num.toString());
console.log('String() function:', String(num));
console.log('Template literal:', `${num}`);

// Formatting Numbers

// Exponential Notation with toExponential()
console.log('\nExponential notation:');
console.log('toExponential():', num.toExponential());
console.log('toExponential(2):', num.toExponential(2));
console.log('toExponential(4):', num.toExponential(4));

// Controlling Decimal Places with toFixed()
console.log('\nFixed decimal places:');
console.log('toFixed():', num.toFixed());
console.log('toFixed(2):', num.toFixed(2));
console.log('toFixed(4):', num.toFixed(4));

// Setting Total Length with toPrecision()
console.log('\nPrecision formatting:');
console.log('toPrecision(4):', num.toPrecision(4));
console.log('toPrecision(6):', num.toPrecision(6));

// Converting Strings to Numbers
console.log('\nConverting strings to numbers:');
console.log('Number("123"):', Number("123"));
console.log('Number("123.45"):', Number("123.45"));
console.log('Number("123abc"):', Number("123abc")); // NaN
console.log('parseInt("123"):', parseInt("123"));
console.log('parseInt("123.45"):', parseInt("123.45")); // Only integer part
console.log('parseFloat("123.45"):', parseFloat("123.45"));
console.log('parseFloat("123.45abc"):', parseFloat("123.45")); // Stops at first non-number

// Parsing with different bases
console.log('\nParsing with bases:');
console.log('parseInt("1010", 2):', parseInt("1010", 2)); // Binary
console.log('parseInt("FF", 16):', parseInt("FF", 16)); // Hexadecimal
console.log('parseInt("77", 8):', parseInt("77", 8)); // Octal

// Checking Number Types
console.log('\nNumber type checking:');
console.log('isNaN(NaN):', isNaN(NaN));
console.log('isNaN("abc"):', isNaN("abc"));
console.log('isNaN(123):', isNaN(123));
console.log('Number.isNaN(NaN):', Number.isNaN(NaN));
console.log('Number.isNaN("abc"):', Number.isNaN("abc")); // More strict

console.log('isFinite(123):', isFinite(123));
console.log('isFinite(Infinity):', isFinite(Infinity));
console.log('Number.isFinite(123):', Number.isFinite(123));

console.log('Number.isInteger(123):', Number.isInteger(123));
console.log('Number.isInteger(123.45):', Number.isInteger(123.45));

// Math operations and edge cases
console.log('\nMath operations:');
console.log('0.1 + 0.2:', 0.1 + 0.2); // Floating point precision issue
console.log('0.1 + 0.2 === 0.3:', 0.1 + 0.2 === 0.3);

// Safe way to compare floating point numbers
const a = 0.1 + 0.2;
const b = 0.3;
console.log('Safe comparison:', Math.abs(a - b) < Number.EPSILON);

// Min and max safe integers
console.log('\nSafe integer limits:');
console.log('MAX_SAFE_INTEGER:', Number.MAX_SAFE_INTEGER);
console.log('MIN_SAFE_INTEGER:', Number.MIN_SAFE_INTEGER);
console.log('isSafeInteger(123):', Number.isSafeInteger(123));
console.log('isSafeInteger(Number.MAX_SAFE_INTEGER + 1):', Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1));