// Helper script to redirect console.log to the UI
(function () {
    const output = document.getElementById('console-output');
    const oldLog = console.log;
    console.log = function (...args) {
        oldLog.apply(console, args);
        const message = args.map(arg => typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg).join(' ');
        output.textContent += message + '\n';
    };
})();

// main.js


const num1 = 5; // Assignment Statement
const num2 = 4; // Assignment Statement
const result = num1 + num2; // Assignment Statement

console.log(result);
document.getElementById('output').textContent = result;