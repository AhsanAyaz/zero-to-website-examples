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

const myName = "Ahsan Ayaz";

console.log(myName);

// 1. Declare multiple variables on one line
let a, b, c, d;

// 2. Assign values to them later
a = 5;
b = 6;
c = 7;
d = 8;

let z = a + b + c - 10; // The expression is evaluated, and the result is stored in z
console.log(z); // Outputs: 8 

// This line is commented out and will not run
// z = a + b + c + d - 10;

let firstname = "Ahsan";
let firstName = "Ayaz"; // This is a different variable

console.log(firstname); // Outputs: "Ahsan"
console.log(firstName); // Outputs: "Ayaz"