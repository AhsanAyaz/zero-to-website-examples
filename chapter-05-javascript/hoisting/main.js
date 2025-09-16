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

// JavaScript Hoisting


console.log('=== JavaScript Hoisting ===');

// What is Hoisting?
// Hoisting is JavaScript's default behavior of moving declarations to the top of their scope
// This happens during the compilation phase, before code execution

console.log('\n--- Variable Hoisting with var ---');

// This works because of hoisting!
console.log('Value of x before declaration:', x); // undefined (not an error!)
var x = 5;
console.log('Value of x after assignment:', x); // 5

// What JavaScript actually does (conceptually):
// var x; // hoisted to the top
// console.log('Value of x before declaration:', x); // undefined
// x = 5;

// Example 2: Multiple var declarations
console.log('\n--- Multiple var declarations ---');
console.log('a =', a); // undefined
console.log('b =', b); // undefined
var a = 1;
var b = 2;
console.log('After assignments: a =', a, ', b =', b);

// Function Hoisting
console.log('\n--- Function Hoisting ---');

// This works! Function declarations are fully hoisted
console.log('Calling hoisted function:', sayHello('World'));

function sayHello(name) {
    return `Hello, ${name}!`;
}

console.log('Calling again after declaration:', sayHello('JavaScript'));

// Another function hoisting example
greetUser(); // This works!

function greetUser() {
    console.log('Function called before its declaration!');
}

// What happens with undefined variables
console.log('\n--- Undefined vs Undeclared ---');

try {
    console.log('Trying to access undeclaredVar:', undeclaredVar);
} catch (error) {
    console.log('Error accessing undeclaredVar:', error.message);
}

console.log('Accessing hoistedVar before declaration:', hoistedVar); // undefined
var hoistedVar = 'I am hoisted';
console.log('hoistedVar after assignment:', hoistedVar);

// let and const: Temporal Dead Zone
console.log('\n--- let and const: Temporal Dead Zone ---');

console.log('Testing let and const hoisting...');

// These will throw ReferenceError if uncommented:
// console.log(letVar); // ReferenceError
// console.log(constVar); // ReferenceError

let letVar = 'I am let';
const constVar = 'I am const';

console.log('letVar after declaration:', letVar);
console.log('constVar after declaration:', constVar);

// Demonstrating the Temporal Dead Zone
console.log('\n--- Temporal Dead Zone Example ---');

function temporalDeadZoneExample() {
    console.log('Inside function, before let declaration');
    
    // This would throw an error:
    // console.log(tempVar); // ReferenceError: Cannot access 'tempVar' before initialization
    
    let tempVar = 'Now I can be accessed';
    console.log('tempVar after declaration:', tempVar);
}

temporalDeadZoneExample();

// Function Expression vs Function Declaration
console.log('\n--- Function Expression vs Function Declaration ---');

// This works (function declaration)
console.log('Calling declared function:', declaredFunction());

function declaredFunction() {
    return 'I am a function declaration';
}

// This won't work (function expression)
try {
    console.log('Calling expressed function:', expressedFunction()); // TypeError
} catch (error) {
    console.log('Error with function expression:', error.message);
}

var expressedFunction = function() {
    return 'I am a function expression';
};

console.log('After assignment, calling expressed function:', expressedFunction());

// Arrow functions and hoisting
console.log('\n--- Arrow Functions and Hoisting ---');

// Arrow functions are not hoisted
try {
    console.log('Calling arrow function:', arrowFunc());
} catch (error) {
    console.log('Error with arrow function:', error.message);
}

var arrowFunc = () => 'I am an arrow function';
console.log('After assignment:', arrowFunc());

// Hoisting in different scopes
console.log('\n--- Hoisting in Different Scopes ---');

var globalVar = 'Global';

function scopeExample() {
    console.log('globalVar inside function:', globalVar); // 'Global'
    console.log('localVar before declaration:', localVar); // undefined (hoisted)
    
    var localVar = 'Local';
    console.log('localVar after assignment:', localVar); // 'Local'
    
    // Inner function
    function innerFunction() {
        console.log('innerVar before declaration:', innerVar); // undefined
        var innerVar = 'Inner';
        console.log('innerVar after assignment:', innerVar); // 'Inner'
    }
    
    innerFunction();
}

scopeExample();

// Practical Example: Counter with closure and hoisting
console.log('\n--- Practical Example: Counter ---');

// This demonstrates how hoisting works with closures
var createCounter = function() {
    console.log('count at creation time:', count); // undefined (hoisted)
    var count = 0;
    
    return function() {
        count++;
        return count;
    };
};

var counter = createCounter();
console.log('Counter 1:', counter()); // 1
console.log('Counter 2:', counter()); // 2
console.log('Counter 3:', counter()); // 3

// Common Pitfall: Loop with var
console.log('\n--- Common Pitfall: Loops with var ---');

console.log('Using var in loop (common mistake):');
for (var i = 1; i <= 3; i++) {
    setTimeout(function() {
        console.log('var loop:', i); // Will print 4, 4, 4
    }, 100);
}

setTimeout(function() {
    console.log('Final value of i:', i); // 4
}, 200);

// Solution with let (block scoped)
console.log('\nUsing let in loop (correct approach):');
for (let j = 1; j <= 3; j++) {
    setTimeout(function() {
        console.log('let loop:', j); // Will print 1, 2, 3
    }, 300);
}

// Variable redeclaration with var
console.log('\n--- Variable Redeclaration ---');

var redeclareMe = 'First value';
console.log('First declaration:', redeclareMe);

var redeclareMe = 'Second value'; // No error with var
console.log('After redeclaration:', redeclareMe);

// This would cause an error with let or const:
// let noRedeclare = 'First';
// let noRedeclare = 'Second'; // SyntaxError

// Best Practices Example
console.log('\n--- Best Practices ---');

// Good practice: declare variables at the top
function bestPracticeExample() {
    // Declare all variables at the top
    var result, temp, calculation;
    
    temp = 10;
    calculation = temp * 2;
    result = calculation + 5;
    
    console.log('Best practice result:', result);
}

bestPracticeExample();

// Modern approach with let/const
function modernApproach() {
    const baseValue = 10;
    let calculation = baseValue * 2;
    let result = calculation + 5;
    
    console.log('Modern approach result:', result);
}

modernApproach();

// Hoisting Quiz Examples
console.log('\n--- Hoisting Quiz Examples ---');

// Quiz 1: What will this print?
console.log('Quiz 1:');
var quiz1 = 1;
function quiz1Function() {
    console.log('quiz1 inside function:', quiz1); // What will this be?
    var quiz1 = 2;
    console.log('quiz1 after local assignment:', quiz1);
}
quiz1Function();

// Quiz 2: Will this work?
console.log('\nQuiz 2:');
try {
    quiz2Function(); // Will this work?
    
    function quiz2Function() {
        console.log('Quiz 2 function executed successfully!');
    }
} catch (error) {
    console.log('Quiz 2 error:', error.message);
}

// Summary and Explanation
console.log('\n=== Summary ===');
console.log('Hoisting behavior:');
console.log('• var declarations are hoisted and initialized with undefined');
console.log('• function declarations are fully hoisted (declaration + definition)');
console.log('• let and const are hoisted but not accessible due to Temporal Dead Zone');
console.log('• function expressions and arrow functions follow var/let/const rules');
console.log('• Understanding hoisting helps avoid common bugs and write better code');

console.log('\nBest practices:');
console.log('• Use let and const instead of var');
console.log('• Declare variables at the top of their scope');
console.log('• Understand the difference between declaration and initialization');
console.log('• Be aware of hoisting when debugging unexpected behavior');