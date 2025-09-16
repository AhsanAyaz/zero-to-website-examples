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

// Understanding the while Loop


// Basic while loop
let counter = 1;

console.log('Basic while loop (1 to 5):');
while (counter <= 5) {
    console.log('Counter:', counter);
    counter++; // Very important - don't forget to increment!
}

// for vs. while: The Key Differences
console.log('\nComparing for vs while:');

// Same task with for loop
console.log('For loop version:');
for (let i = 1; i <= 3; i++) {
    console.log('For loop:', i);
}

// Same task with while loop
console.log('While loop version:');
let i = 1;
while (i <= 3) {
    console.log('While loop:', i);
    i++;
}

// The Pitfall: Infinite Loops
console.log('\nAvoid infinite loops!');
// DON'T DO THIS - it would create an infinite loop:
// let badCounter = 1;
// while (badCounter <= 5) {
//     console.log(badCounter);
//     // Missing increment - would run forever!
// }

// When to Use a while Loop
console.log('\nWhen while loops are preferred:');

// Example 1: Reading until a condition is met
let numbers = [5, 3, 8, 2, 9, 1, 4];
let index = 0;
let found = false;

console.log('Finding first number greater than 7:');
while (index < numbers.length && !found) {
    if (numbers[index] > 7) {
        console.log('Found:', numbers[index], 'at index:', index);
        found = true;
    } else {
        console.log('Checking index', index + ':', numbers[index]);
        index++;
    }
}

// Example 2: Processing until empty
let items = ['apple', 'banana', 'orange'];
console.log('\nProcessing items until empty:');
while (items.length > 0) {
    const item = items.pop();
    console.log('Processing:', item);
    console.log('Items remaining:', items.length);
}

// Example 3: User input simulation (would use prompt in real scenario)
let attempts = 0;
const maxAttempts = 3;
const correctPassword = "secret123";
let userPassword = "wrong"; // Simulating user input

console.log('\nPassword attempt simulation:');
while (attempts < maxAttempts && userPassword !== correctPassword) {
    attempts++;
    console.log(`Attempt ${attempts}: Password "${userPassword}" is incorrect`);
    
    // Simulate different user inputs
    if (attempts === 1) userPassword = "password";
    else if (attempts === 2) userPassword = "secret123";
}

if (userPassword === correctPassword) {
    console.log('Access granted!');
} else {
    console.log('Maximum attempts reached. Access denied.');
}

// Example 4: Growing or shrinking values
let population = 100;
let years = 0;
const growthRate = 1.05; // 5% growth per year
const targetPopulation = 200;

console.log('\nPopulation growth simulation:');
console.log(`Starting population: ${population}`);

while (population < targetPopulation) {
    years++;
    population = Math.floor(population * growthRate);
    console.log(`Year ${years}: Population ${population}`);
}

console.log(`Reached target population of ${targetPopulation} in ${years} years`);

// Example 5: Random number generation
console.log('\nRandom number generation until condition:');
let randomNum;
let tries = 0;
const target = 8;

while (randomNum !== target) {
    tries++;
    randomNum = Math.floor(Math.random() * 10) + 1; // Random 1-10
    console.log(`Try ${tries}: Generated ${randomNum}`);
}

console.log(`Hit target ${target} after ${tries} tries!`);

// While loop with arrays
const colors = ['red', 'green', 'blue', 'yellow', 'purple'];
let colorIndex = 0;

console.log('\nProcessing colors with while loop:');
while (colorIndex < colors.length) {
    console.log(`Color ${colorIndex + 1}: ${colors[colorIndex]}`);
    colorIndex++;
}

// While loop with objects
const student = {
    name: 'John',
    grades: [85, 92, 78, 96, 88],
    currentGrade: 0
};

let sum = 0;
let gradeIndex = 0;

console.log('\nCalculating average grade:');
while (gradeIndex < student.grades.length) {
    console.log(`Adding grade: ${student.grades[gradeIndex]}`);
    sum += student.grades[gradeIndex];
    gradeIndex++;
}

const average = sum / student.grades.length;
console.log(`${student.name}'s average grade: ${average.toFixed(2)}`);