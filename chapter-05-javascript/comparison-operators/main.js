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

// Relational Operators

// Less Than (<) and Greater Than (>)
const result1 = 2 < 3;
console.log('2 < 3:', result1); // Output: true

const result2 = 3 > 3;
console.log('3 > 3:', result2); // Output: false (3 is not strictly greater than 3)

// Less Than or Equal To (<=) and Greater Than or Equal To (>=)
console.log('3 <= 3:', 3 <= 3); // Output: true
console.log('3 >= 3:', 3 >= 3); // Output: true
console.log('2 <= 3:', 2 <= 3); // Output: true
console.log('4 >= 3:', 4 >= 3); // Output: true

// Equality Operators

// Loose Equality (==) and Inequality (!=)
const looseEquality = 22 == '22';
console.log("22 == '22':", looseEquality); // Output: true

const looseInequality = 3 != 3;
console.log('3 != 3:', looseInequality); // Output: false

// Strict Equality (===) and Inequality (!==)
const strictEquality = 22 === '22';
console.log("22 === '22':", strictEquality); // Output: false

const strictInequality = 3 !== 3;
console.log('3 !== 3:', strictInequality); // Output: false

// More examples of strict vs loose
console.log('\nStrict vs Loose Comparison Examples:');
console.log("5 == '5':", 5 == '5');   // true (loose)
console.log("5 === '5':", 5 === '5'); // false (strict)
console.log('null == undefined:', null == undefined);   // true (loose)
console.log('null === undefined:', null === undefined); // false (strict)

// Boolean context examples
console.log('\nBoolean values:');
console.log('true === true:', true === true);     // true
console.log('false === false:', false === false); // true
console.log('true === false:', true === false);   // false