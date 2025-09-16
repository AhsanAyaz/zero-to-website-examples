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

console.log('abc1');

// console.log('abc2');
// console.log('abc3');
console.log('abc4');

// Log the final value for debugging purposes
const result = 42;
console.log('Final value:', result);

/*
This block of code is temporarily disabled.
It was used for testing the initial output
but is no longer needed in production.

console.log('abc2');
console.log('abc3');
*/

console.log('This line is outside the comment and will execute.');