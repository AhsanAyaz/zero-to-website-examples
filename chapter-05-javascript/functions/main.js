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

// Defining and Calling Functions


// Simple function with no parameters
function sayHello() {
    console.log('Hello from function!');
}

// Function invocation
sayHello();

// Function with parameters
function greet(name) {
    console.log('Hello, ' + name + '!');
}

greet('Ahsan');
greet('World');

// Function with multiple parameters
function add(a, b) {
    console.log(a + ' + ' + b + ' = ' + (a + b));
}

add(5, 3);
add(10, 20);

// The return statement
function multiply(x, y) {
    return x * y;
}

const result = multiply(4, 5);
console.log('multiply(4, 5) =', result);

// Function with return value used in expression
const total = multiply(3, 7) + multiply(2, 4);
console.log('Total:', total);

// Local Variables and Scope
function calculateArea() {
    const length = 10; // Local variable
    const width = 5;   // Local variable
    const area = length * width;
    
    console.log('Inside function - area:', area);
    return area;
}

const roomArea = calculateArea();
console.log('Outside function - roomArea:', roomArea);

// This would cause an error if uncommented:
// console.log(length); // ReferenceError: length is not defined

// Function expressions
const square = function(num) {
    return num * num;
};

console.log('square(6) =', square(6));

// Arrow functions
const cube = (num) => {
    return num * num * num;
};

console.log('cube(3) =', cube(3));

// Short arrow function
const double = num => num * 2;
console.log('double(8) =', double(8));