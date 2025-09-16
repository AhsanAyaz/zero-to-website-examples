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

// Simple Assignment

let age = 32; // The value 32 is assigned to the variable 'age'
console.log('Initial age:', age);

// Traditional way to modify a variable
age = age + 5; // Read the value of age (32), add 5, then assign the result (37) back to age.
console.log('After traditional addition:', age);

// Reset for demonstration
age = 32;

// Addition Assignment (+=)
age += 5; // age is now 37
console.log('After += 5:', age); // Output: 37

// Reset for demonstration
age = 32;

// Subtraction Assignment (-=)
age -= 5; // age is now 27
console.log('After -= 5:', age); // Output: 27

// Reset for demonstration
age = 32;

// Multiplication Assignment (*=)
age *= 4; // age is now 128
console.log('After *= 4:', age); // Output: 128

// Reset for demonstration
age = 32;

// Division Assignment (/=)
age /= 4; // age is now 8
console.log('After /= 4:', age); // Output: 8

// Reset for demonstration
age = 32;

// Remainder Assignment (%=)
age %= 5; // The remainder of 32 divided by 5 is 2. The value of age becomes 2.
console.log('After %= 5:', age); // Output: 2

// Reset for demonstration
age = 2;

// Exponentiation Assignment (**=)
age **= 5; // This is equivalent to 2 to the power of 5, which is 32.
console.log('After **= 5:', age); // Output: 32

// Demonstrating equivalence
console.log('\nEquivalent operations:');
let value = 10;
console.log('Initial value:', value);
value = value + 1;
console.log('value = value + 1:', value);

value = 10; // reset
value += 1;
console.log('value += 1:', value);

value = 10; // reset
value++;
console.log('value++:', value);