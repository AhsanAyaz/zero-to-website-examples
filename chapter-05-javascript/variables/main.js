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

const myName = 'Ahsan';

console.log(myName); // Output: 'Ahsan'

let isLoading = false; // Initially, nothing is loading
console.log('Loading:', isLoading); // Output: Loading: false

isLoading = true; // Something starts loading
console.log('Loading:', isLoading); // Output: Loading: true

isLoading = false; // The process finishes
console.log('Loading:', isLoading); // Output: Loading: false

const myAge = 32;
console.log('My age:', myAge);

// This would cause an error if uncommented:
// myAge = 33; // TypeError: Assignment to constant variable.