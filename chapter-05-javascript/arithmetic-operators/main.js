// Helper script to redirect console.log to the UI
(function () {
    const output = document.getElementById('output');
    const oldLog = console.log;
    console.log = function (...args) {
        // Log to the original console
        oldLog.apply(console, args);
        // Log to the UI
        const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg).join(' ');
        output.textContent += message + '\n';
    };
})();

// Addition and Subtraction
console.log('Addition:', 2 + 3); // This expression evaluates to 5
console.log('Subtraction:', 5 - 2); // This expression evaluates to 3

// Complex arithmetic expression
const result = 5 - 2 + 10 + 100 - 50;
console.log('Complex result:', result); // Output: 63

// Multiplication and Division
console.log('Multiplication:', 5 * 3); // Evaluates to 15
console.log('Division:', 10 / 5); // Evaluates to 2
console.log('Chained multiplication:', 5 * 3 * 5); // Evaluates to 75

// Modulus (Remainder) Operator
console.log('7 % 2 =', 7 % 2);  // Returns 1 (because 2 goes into 7 three times, with 1 left over)
console.log('13 % 5 =', 13 % 5); // Returns 3 (because 5 goes into 13 two times, with 3 left over)

// Exponentiation Operator
console.log('2 ** 4 =', 2 ** 4); // Returns 16
console.log('2 ** 8 =', 2 ** 8); // Returns 256

// Increment and Decrement Operators
let counter = 5;
console.log('Initial counter:', counter); // 5
counter++; // The value of counter is now 6
console.log('After increment:', counter); // 6

let counter2 = 9;
console.log('Initial counter2:', counter2); // 9
counter2--; // The value of counter2 is now 8
console.log('After decrement:', counter2); // 8

// Multiple increments/decrements
let c = 5; // c is 5
console.log('c initial:', c);
c++;       // c is now 6
console.log('c after ++:', c);
c++;       // c is now 7
console.log('c after ++:', c);
c++;       // c is now 8
console.log('c after ++:', c);
c--;       // c is now 7
console.log('c after --:', c);