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

// The Problem of Repetitive Code
console.log('Without loops - repetitive code:');
console.log('Student 1');
console.log('Student 2');
console.log('Student 3');
console.log('Student 4');
console.log('Student 5');

// The Solution: The for Loop
console.log('\nWith for loop - efficient code:');
for (let i = 1; i <= 5; i++) {
    console.log('Student ' + i);
}

// Basic for loop structure
console.log('\nBasic counting:');
for (let count = 0; count < 10; count++) {
    console.log('Count:', count);
}

// Iterating Through an Array
const fruits = ['apple', 'banana', 'orange', 'grape', 'strawberry'];

console.log('\nIterating through fruits array:');
for (let i = 0; i < fruits.length; i++) {
    console.log('Index ' + i + ':', fruits[i]);
}

// Creating New Arrays with Loops
const numbers = [1, 2, 3, 4, 5];
const doubled = [];

console.log('\nCreating doubled array:');
for (let i = 0; i < numbers.length; i++) {
    doubled.push(numbers[i] * 2);
}

console.log('Original:', numbers);
console.log('Doubled:', doubled);

// Looping in Reverse
console.log('\nLooping in reverse:');
for (let i = fruits.length - 1; i >= 0; i--) {
    console.log('Reverse index ' + i + ':', fruits[i]);
}

// Different step sizes
console.log('\nCounting by 2s:');
for (let i = 0; i <= 20; i += 2) {
    console.log('Even number:', i);
}

// Nested loops
console.log('\nMultiplication table (3x3):');
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + ' x ' + j + ' = ' + (i * j));
    }
}