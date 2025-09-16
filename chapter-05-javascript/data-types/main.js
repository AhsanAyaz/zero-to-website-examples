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

// Primitive Data Types

// 1. String
const name = "Muhammad Ahsan";
const greeting = 'Hello, World!';
console.log('String examples:', name, greeting);
console.log('typeof name:', typeof name);

// 2. Number
const age = 32;
const temperature = -5.7;
console.log('Number examples:', age, temperature);
console.log('typeof age:', typeof age);

// 3. BigInt
const bigNumber = 123456789012345678901234567890n;
console.log('BigInt example:', bigNumber);
console.log('typeof bigNumber:', typeof bigNumber);

// 4. Boolean
const isActive = true;
const isComplete = false;
console.log('Boolean examples:', isActive, isComplete);
console.log('typeof isActive:', typeof isActive);

// 5. Undefined
let undefinedVar;
console.log('Undefined example:', undefinedVar);
console.log('typeof undefinedVar:', typeof undefinedVar);

// 6. Null
const nullVar = null;
console.log('Null example:', nullVar);
console.log('typeof nullVar:', typeof nullVar); // Note: this shows "object" due to a JavaScript quirk

// Structural Data Types

// 1. Array
const fruits = ['apple', 'banana', 'orange'];
console.log('Array example:', fruits);
console.log('typeof fruits:', typeof fruits); // Shows "object"
console.log('Array.isArray(fruits):', Array.isArray(fruits)); // Better way to check

// 2. Object
const person = {
    name: 'Ahsan',
    age: 32,
    city: 'Karachi'
};
console.log('Object example:', person);
console.log('typeof person:', typeof person);

// Identifying Data Types with typeof
console.log('\nAll typeof examples:');
console.log('typeof "hello":', typeof "hello");
console.log('typeof 42:', typeof 42);
console.log('typeof true:', typeof true);
console.log('typeof undefined:', typeof undefined);
console.log('typeof null:', typeof null);
console.log('typeof {}:', typeof {});
console.log('typeof []:', typeof []);
console.log('typeof function(){}:', typeof function(){});