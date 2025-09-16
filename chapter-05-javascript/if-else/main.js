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

// Understanding the Logic of Conditionals

// Basic if statement
const age = 18;

console.log('Basic if statement:');
if (age >= 18) {
    console.log('You are an adult!');
}

// if-else statement
const temperature = 25;

console.log('\nif-else statement:');
if (temperature > 30) {
    console.log('It\'s hot outside!');
} else {
    console.log('The weather is nice.');
}

// if-else if-else chain
const score = 85;

console.log('\nif-else if-else chain:');
if (score >= 90) {
    console.log('Grade: A');
} else if (score >= 80) {
    console.log('Grade: B');
} else if (score >= 70) {
    console.log('Grade: C');
} else if (score >= 60) {
    console.log('Grade: D');
} else {
    console.log('Grade: F');
}

// Implementing Conditionals in JavaScript

// Getting User Input (simulated with variables)
const userInput1 = "25";
const userInput2 = "30";

console.log('\nUser input simulation:');
console.log('First input:', userInput1, typeof userInput1);
console.log('Second input:', userInput2, typeof userInput2);

// The Problem with String Comparison
console.log('\nString comparison problem:');
if (userInput1 > userInput2) {
    console.log('First number is greater (string comparison)');
} else {
    console.log('Second number is greater or equal (string comparison)');
}

// This gives wrong result because "30" < "25" in string comparison!

// Converting JavaScript Strings to Numbers
const num1 = Number(userInput1);
const num2 = Number(userInput2);

console.log('\nAfter number conversion:');
console.log('First number:', num1, typeof num1);
console.log('Second number:', num2, typeof num2);

// Building the Full If-Else If-Else Structure
console.log('\nCorrect numeric comparison:');
if (num1 > num2) {
    console.log('First number is greater');
} else if (num1 < num2) {
    console.log('Second number is greater');
} else {
    console.log('Both numbers are equal');
}

// Complex conditions with logical operators
const username = "admin";
const password = "secret123";
const isActive = true;

console.log('\nComplex conditions:');
if (username === "admin" && password === "secret123" && isActive) {
    console.log('Access granted!');
} else if (!isActive) {
    console.log('Account is inactive');
} else {
    console.log('Invalid credentials');
}

// Using logical OR
const day = "Saturday";

console.log('\nLogical OR example:');
if (day === "Saturday" || day === "Sunday") {
    console.log('It\'s weekend!');
} else {
    console.log('It\'s a weekday');
}

// Nested if statements
const weather = "sunny";
const hasUmbrella = false;

console.log('\nNested if statements:');
if (weather === "rainy") {
    if (hasUmbrella) {
        console.log('You can go out with your umbrella');
    } else {
        console.log('Better stay inside or get an umbrella');
    }
} else {
    console.log('Good weather to go out!');
}

// Ternary operator (shorthand if-else)
const status = age >= 18 ? "adult" : "minor";
console.log('\nTernary operator result:', status);

// Multiple ternary operators
const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
console.log('Grade using ternary:', grade);

// Truthy/Falsy in conditionals
const emptyString = "";
const zeroValue = 0;
const nullValue = null;
const undefinedValue = undefined;

console.log('\nTruthy/Falsy in conditionals:');
if (emptyString) {
    console.log('Empty string is truthy');
} else {
    console.log('Empty string is falsy');
}

if (zeroValue) {
    console.log('Zero is truthy');
} else {
    console.log('Zero is falsy');
}

// Practical examples
const userAge = 25;
const hasLicense = true;
const hasInsurance = true;

console.log('\nPractical driving eligibility check:');
if (userAge >= 18) {
    if (hasLicense && hasInsurance) {
        console.log('You can drive!');
    } else if (!hasLicense) {
        console.log('You need a driving license');
    } else {
        console.log('You need insurance');
    }
} else {
    console.log('You must be 18 or older to drive');
}