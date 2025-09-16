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

// Creating and Working with Arrays


// Creating an array
const fruits = ['apple', 'banana', 'orange'];
console.log('Fruits array:', fruits);

// Accessing Elements with an Index
console.log('First fruit:', fruits[0]);  // apple
console.log('Second fruit:', fruits[1]); // banana
console.log('Third fruit:', fruits[2]);  // orange

// Finding the Array's Size: The length Property
console.log('Array length:', fruits.length);

// Modifying Arrays: The Core Methods

// Adding elements to the end - push()
fruits.push('grape');
console.log('After push:', fruits);

// Removing elements from the end - pop()
const removed = fruits.pop();
console.log('Popped element:', removed);
console.log('After pop:', fruits);

// Adding elements to the beginning - unshift()
fruits.unshift('strawberry');
console.log('After unshift:', fruits);

// Removing elements from the beginning - shift()
const firstRemoved = fruits.shift();
console.log('Shifted element:', firstRemoved);
console.log('After shift:', fruits);

// The const Conundrum
const numbers = [1, 2, 3];
console.log('Original numbers:', numbers);

// This works - modifying the contents
numbers.push(4);
numbers[0] = 10;
console.log('Modified numbers:', numbers);

// This would cause an error if uncommented:
// numbers = [5, 6, 7]; // TypeError: Assignment to constant variable

// Identifying an Array: typeof vs Array.isArray()
console.log('typeof numbers:', typeof numbers); // "object"
console.log('Array.isArray(numbers):', Array.isArray(numbers)); // true

// Different ways to create arrays
const emptyArray = [];
const numbersArray = [1, 2, 3, 4, 5];
const mixedArray = ['hello', 42, true, null];

console.log('Empty array:', emptyArray);
console.log('Numbers array:', numbersArray);
console.log('Mixed array:', mixedArray);

// Pass by Reference: The Copying Trap
const originalArray = [1, 2, 3];
const referenceCopy = originalArray; // This creates a reference, not a copy

referenceCopy.push(4);
console.log('Original after modifying reference:', originalArray); // [1, 2, 3, 4]

// To create a true copy, use spread operator
const trueCopy = [...originalArray];
trueCopy.push(5);
console.log('Original after modifying true copy:', originalArray); // [1, 2, 3, 4]
console.log('True copy:', trueCopy); // [1, 2, 3, 4, 5]