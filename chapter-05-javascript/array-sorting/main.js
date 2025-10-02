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

// Sorting Strings
console.log('--- Sorting Strings ---');
const fruits = ['Apple', 'Orange', 'Grapes', 'Banana'];
console.log('Original:', fruits);
fruits.sort();
console.log('Sorted:', fruits);
fruits.reverse();
console.log('Reversed:', fruits);

// Sorting Numbers (Incorrectly)
console.log('\n--- Sorting Numbers (Incorrectly) ---');
const numbers1 = [40, 100, 1, 5, 25, 10];
console.log('Original:', numbers1);
numbers1.sort();
console.log('Sorted (as strings):', numbers1);

// Sorting Numbers (Correctly with a compare function)
console.log('\n--- Sorting Numbers (Correctly) ---');
const numbers2 = [40, 100, 1, 5, 25, 10];
console.log('Original:', numbers2);
numbers2.sort(function(a, b) {
  return a - b; // Ascending
});
console.log('Ascending:', numbers2);

numbers2.sort(function(a, b) {
  return b - a; // Descending
});
console.log('Descending:', numbers2);

// Sorting an Array of Objects
console.log('\n--- Sorting Array of Objects ---');
const students = [
  { name: 'Ahsan', marks: 89 },
  { name: 'Saad', marks: 99 },
  { name: 'Mohsin', marks: 98 }
];
console.log('Original Students:', students);

students.sort(function(a, b) {
  return a.marks - b.marks;
});
console.log('Sorted by marks (ascending):', students);

students.sort(function(a, b) {
  return b.marks - a.marks;
});
console.log('Sorted by marks (descending):', students);
