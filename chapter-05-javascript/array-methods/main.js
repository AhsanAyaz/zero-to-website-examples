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

// Converting Arrays to Strings

const fruits = ['apple', 'banana', 'orange', 'grape'];

// The toString() Method
console.log('Original array:', fruits);
console.log('toString():', fruits.toString());

// The join() Method: Custom Separators
console.log('\nCustom separators with join():');
console.log('join() with default:', fruits.join());
console.log('join(" | "):', fruits.join(' | '));
console.log('join(" - "):', fruits.join(' - '));
console.log('join(""):', fruits.join(''));

// Adding and Removing Elements: A Deeper Dive

let numbers = [1, 2, 3];
console.log('\nInitial array:', numbers);

// pop() and push() Revisited
const lastElement = numbers.pop();
console.log('After pop():', numbers);
console.log('Popped element:', lastElement);

numbers.push(4, 5);
console.log('After push(4, 5):', numbers);

// shift() and unshift() Revisited
const firstElement = numbers.shift();
console.log('After shift():', numbers);
console.log('Shifted element:', firstElement);

numbers.unshift(0, 1);
console.log('After unshift(0, 1):', numbers);

// Combining Arrays

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [7, 8, 9];

// The concat() Method
console.log('\nCombining arrays:');
console.log('Array 1:', arr1);
console.log('Array 2:', arr2);
console.log('Array 3:', arr3);

const combined = arr1.concat(arr2, arr3);
console.log('concat() result:', combined);

// The Spread Syntax (...)
const spreadCombined = [...arr1, ...arr2, ...arr3];
console.log('Spread syntax result:', spreadCombined);

// Spread with additional elements
const withExtra = [0, ...arr1, 3.5, ...arr2, ...arr3, 10];
console.log('Spread with extra elements:', withExtra);

// Working with Nested Arrays

const nested = [[1, 2], [3, 4], [5, [6, 7]], 8];
console.log('\nNested array:', nested);

// The flat() Method
console.log('flat():', nested.flat());
console.log('flat(2):', nested.flat(2)); // Deep flatten

// The splice() Method: The Ultimate Array Modifier
const testArray = ['a', 'b', 'c', 'd', 'e'];
console.log('\nSplice method examples:');
console.log('Original:', testArray);

// Remove elements
const removed = testArray.splice(1, 2); // Remove 2 elements starting at index 1
console.log('After splice(1, 2):', testArray);
console.log('Removed elements:', removed);

// Add elements
testArray.splice(1, 0, 'x', 'y'); // Add elements at index 1, remove 0
console.log('After splice(1, 0, "x", "y"):', testArray);

// Replace elements
testArray.splice(2, 1, 'z'); // Replace 1 element at index 2
console.log('After splice(2, 1, "z"):', testArray);

// Creating Sub-Arrays with slice()
const originalArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('\nSlice method examples:');
console.log('Original:', originalArray);
console.log('slice(2, 5):', originalArray.slice(2, 5)); // Elements from index 2 to 4
console.log('slice(3):', originalArray.slice(3)); // From index 3 to end
console.log('slice(-3):', originalArray.slice(-3)); // Last 3 elements
console.log('slice(-5, -2):', originalArray.slice(-5, -2)); // From 5th last to 2nd last

// Advanced Array Methods (ES6+)
console.log('\nAdvanced array methods:');

const ages = [16, 21, 18, 25, 30, 17];

// find() - finds first matching element
const adult = ages.find(age => age >= 18);
console.log('First adult age:', adult);

// findIndex() - finds index of first matching element
const adultIndex = ages.findIndex(age => age >= 18);
console.log('Index of first adult:', adultIndex);

// filter() - creates new array with matching elements
const adults = ages.filter(age => age >= 18);
console.log('All adult ages:', adults);

// map() - creates new array by transforming each element
const doubled = numbers.map(num => num * 2);
console.log('Original numbers:', numbers);
console.log('Doubled numbers:', doubled);

// reduce() - reduces array to single value
const sum = numbers.reduce((total, num) => total + num, 0);
console.log('Sum of numbers:', sum);

// some() - tests if at least one element matches
const hasMinor = ages.some(age => age < 18);
console.log('Has minor:', hasMinor);

// every() - tests if all elements match
const allAdults = ages.every(age => age >= 18);
console.log('All adults:', allAdults);

// includes() - checks if array contains value
console.log('Includes 25:', ages.includes(25));
console.log('Includes 100:', ages.includes(100));

// indexOf() and lastIndexOf()
const letters = ['a', 'b', 'c', 'b', 'd'];
console.log('Letters:', letters);
console.log('indexOf("b"):', letters.indexOf('b')); // First occurrence
console.log('lastIndexOf("b"):', letters.lastIndexOf('b')); // Last occurrence