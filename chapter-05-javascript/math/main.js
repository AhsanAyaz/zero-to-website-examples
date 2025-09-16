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

// JavaScript Math Object and Operations

console.log('=== JavaScript Math Object ===');

// Math Constants
console.log('\n--- Mathematical Constants ---');
console.log('Math.PI (π):', Math.PI);
console.log('Math.E (Euler\'s number):', Math.E);
console.log('Math.LN2 (natural log of 2):', Math.LN2);
console.log('Math.LN10 (natural log of 10):', Math.LN10);
console.log('Math.LOG2E (log base 2 of E):', Math.LOG2E);
console.log('Math.LOG10E (log base 10 of E):', Math.LOG10E);
console.log('Math.SQRT1_2 (√0.5):', Math.SQRT1_2);
console.log('Math.SQRT2 (√2):', Math.SQRT2);

// Basic Math Methods
console.log('\n--- Basic Math Methods ---');

// Absolute value
console.log('Math.abs(-5):', Math.abs(-5)); // 5
console.log('Math.abs(3.14):', Math.abs(3.14)); // 3.14
console.log('Math.abs(-0):', Math.abs(-0)); // 0

// Rounding functions
const testNumber = 4.7;
const negativeNumber = -4.3;

console.log('\nRounding functions:');
console.log('Original number:', testNumber);
console.log('Math.round(4.7):', Math.round(testNumber)); // 5
console.log('Math.floor(4.7):', Math.floor(testNumber)); // 4
console.log('Math.ceil(4.7):', Math.ceil(testNumber)); // 5

console.log('\nNegative number:', negativeNumber);
console.log('Math.round(-4.3):', Math.round(negativeNumber)); // -4
console.log('Math.floor(-4.3):', Math.floor(negativeNumber)); // -5
console.log('Math.ceil(-4.3):', Math.ceil(negativeNumber)); // -4

// Truncation
console.log('\nTruncation (remove decimal part):');
console.log('Math.trunc(4.7):', Math.trunc(4.7)); // 4
console.log('Math.trunc(-4.7):', Math.trunc(-4.7)); // -4

// Min and Max
console.log('\n--- Finding Min and Max ---');
console.log('Math.min(5, 3, 8, 1, 9):', Math.min(5, 3, 8, 1, 9)); // 1
console.log('Math.max(5, 3, 8, 1, 9):', Math.max(5, 3, 8, 1, 9)); // 9

// With arrays (using spread operator)
const numbers = [12, 5, 8, 130, 44];
console.log('Numbers array:', numbers);
console.log('Math.min(...numbers):', Math.min(...numbers)); // 5
console.log('Math.max(...numbers):', Math.max(...numbers)); // 130

// Power and Square Root
console.log('\n--- Power and Square Root ---');
console.log('Math.pow(2, 3) (2³):', Math.pow(2, 3)); // 8
console.log('Math.pow(4, 0.5) (√4):', Math.pow(4, 0.5)); // 2
console.log('Math.sqrt(16):', Math.sqrt(16)); // 4
console.log('Math.sqrt(2):', Math.sqrt(2)); // 1.414...
console.log('Math.cbrt(27) (cube root):', Math.cbrt(27)); // 3

// Exponential and Logarithm
console.log('\n--- Exponential and Logarithm ---');
console.log('Math.exp(1) (e¹):', Math.exp(1)); // ~2.718
console.log('Math.log(Math.E):', Math.log(Math.E)); // 1
console.log('Math.log10(100):', Math.log10(100)); // 2
console.log('Math.log2(8):', Math.log2(8)); // 3

// Trigonometric Functions
console.log('\n--- Trigonometric Functions ---');
console.log('Math.sin(Math.PI / 2):', Math.sin(Math.PI / 2)); // 1
console.log('Math.cos(0):', Math.cos(0)); // 1
console.log('Math.tan(Math.PI / 4):', Math.tan(Math.PI / 4)); // 1

// Convert degrees to radians for trig functions
function degreesToRadians(degrees) {
    return degrees * (Math.PI / 180);
}

console.log('\nUsing degrees (converted to radians):');
console.log('sin(30°):', Math.sin(degreesToRadians(30))); // 0.5
console.log('cos(60°):', Math.cos(degreesToRadians(60))); // 0.5
console.log('tan(45°):', Math.tan(degreesToRadians(45))); // 1

// Random Numbers
console.log('\n--- Random Numbers ---');

// Basic random (0 to 1, exclusive of 1)
console.log('Math.random():', Math.random());
console.log('Math.random():', Math.random());
console.log('Math.random():', Math.random());

// Random integer between 1 and 10
function randomInt1to10() {
    return Math.floor(Math.random() * 10) + 1;
}

console.log('\nRandom integers 1-10:');
console.log(randomInt1to10(), randomInt1to10(), randomInt1to10(), randomInt1to10());

// Random integer in a range
function randomIntRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log('\nRandom integers 50-100:');
console.log(randomIntRange(50, 100), randomIntRange(50, 100), randomIntRange(50, 100));

// Random float in a range
function randomFloatRange(min, max) {
    return Math.random() * (max - min) + min;
}

console.log('\nRandom floats 1.0-5.0:');
console.log(randomFloatRange(1, 5).toFixed(2), randomFloatRange(1, 5).toFixed(2));

// Practical Examples
console.log('\n--- Practical Examples ---');

// 1. Calculate circle area and circumference
function calculateCircle(radius) {
    const area = Math.PI * Math.pow(radius, 2);
    const circumference = 2 * Math.PI * radius;
    
    return {
        area: Math.round(area * 100) / 100, // Round to 2 decimal places
        circumference: Math.round(circumference * 100) / 100
    };
}

const circle = calculateCircle(5);
console.log('Circle with radius 5:');
console.log('  Area:', circle.area);
console.log('  Circumference:', circle.circumference);

// 2. Distance between two points
function distance(x1, y1, x2, y2) {
    const deltaX = x2 - x1;
    const deltaY = y2 - y1;
    return Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
}

const dist = distance(0, 0, 3, 4);
console.log('\nDistance from (0,0) to (3,4):', dist);

// 3. Generate random color
function randomColor() {
    const r = randomIntRange(0, 255);
    const g = randomIntRange(0, 255);
    const b = randomIntRange(0, 255);
    return `rgb(${r}, ${g}, ${b})`;
}

console.log('\nRandom colors:');
console.log(randomColor());
console.log(randomColor());
console.log(randomColor());

// 4. Round to specific decimal places
function roundToDecimals(num, decimals) {
    const factor = Math.pow(10, decimals);
    return Math.round(num * factor) / factor;
}

const preciseNumber = 3.14159265359;
console.log('\nRounding π to different decimal places:');
console.log('Original:', preciseNumber);
console.log('0 decimals:', roundToDecimals(preciseNumber, 0));
console.log('2 decimals:', roundToDecimals(preciseNumber, 2));
console.log('4 decimals:', roundToDecimals(preciseNumber, 4));

// 5. Check if number is even or odd using modulo
function isEven(num) {
    return num % 2 === 0;
}

console.log('\nEven/Odd check:');
const testNumbers = [1, 2, 3, 4, 5, 10, 17, 24];
testNumbers.forEach(num => {
    console.log(`${num} is ${isEven(num) ? 'even' : 'odd'}`);
});

// 6. Calculate compound interest
function compoundInterest(principal, rate, time, compound) {
    // A = P(1 + r/n)^(nt)
    const amount = principal * Math.pow((1 + rate / compound), compound * time);
    return Math.round(amount * 100) / 100;
}

const investment = compoundInterest(1000, 0.05, 5, 12); // $1000 at 5% for 5 years, compounded monthly
console.log('\nCompound Interest:');
console.log('$1000 at 5% for 5 years (monthly compounding):', investment);

// 7. Convert between different number bases
console.log('\n--- Number Base Conversions ---');
const number = 255;
console.log('Decimal 255 in different bases:');
console.log('Binary:', number.toString(2));
console.log('Octal:', number.toString(8));
console.log('Hexadecimal:', number.toString(16));

// Parse from different bases
console.log('\nParsing from different bases to decimal:');
console.log('Binary "11111111":', parseInt('11111111', 2));
console.log('Octal "377":', parseInt('377', 8));
console.log('Hex "FF":', parseInt('FF', 16));

// 8. Dice rolling simulation
function rollDice(sides = 6) {
    return randomIntRange(1, sides);
}

console.log('\nDice rolling:');
console.log('Standard die (6 sides):', rollDice(), rollDice(), rollDice());
console.log('D20 (20 sides):', rollDice(20), rollDice(20), rollDice(20));

// Multiple dice
function rollMultipleDice(numDice, sides = 6) {
    let total = 0;
    const rolls = [];
    
    for (let i = 0; i < numDice; i++) {
        const roll = rollDice(sides);
        rolls.push(roll);
        total += roll;
    }
    
    return { rolls, total };
}

const diceResult = rollMultipleDice(3);
console.log('Rolling 3 dice:', diceResult.rolls, 'Total:', diceResult.total);

// 9. Temperature conversion
function celsiusToFahrenheit(celsius) {
    return Math.round((celsius * 9/5 + 32) * 100) / 100;
}

function fahrenheitToCelsius(fahrenheit) {
    return Math.round((fahrenheit - 32) * 5/9 * 100) / 100;
}

console.log('\nTemperature conversions:');
console.log('0°C =', celsiusToFahrenheit(0), '°F');
console.log('100°C =', celsiusToFahrenheit(100), '°F');
console.log('32°F =', fahrenheitToCelsius(32), '°C');
console.log('212°F =', fahrenheitToCelsius(212), '°C');

// 10. Statistical calculations
function calculateStats(numbers) {
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const mean = sum / numbers.length;
    
    // Median
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 
        ? (sorted[mid - 1] + sorted[mid]) / 2 
        : sorted[mid];
    
    // Standard deviation
    const variance = numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / numbers.length;
    const stdDev = Math.sqrt(variance);
    
    return {
        sum: Math.round(sum * 100) / 100,
        mean: Math.round(mean * 100) / 100,
        median: median,
        stdDev: Math.round(stdDev * 100) / 100,
        min: Math.min(...numbers),
        max: Math.max(...numbers)
    };
}

const data = [10, 20, 30, 40, 50];
const stats = calculateStats(data);
console.log('\nStatistical analysis of', data);
console.log('Sum:', stats.sum);
console.log('Mean:', stats.mean);
console.log('Median:', stats.median);
console.log('Standard Deviation:', stats.stdDev);
console.log('Min:', stats.min);
console.log('Max:', stats.max);

// Summary
console.log('\n=== Summary ===');
console.log('The Math object provides:');
console.log('• Mathematical constants (PI, E, etc.)');
console.log('• Basic operations (abs, round, floor, ceil)');
console.log('• Min/max functions');
console.log('• Power and root functions');
console.log('• Trigonometric functions');
console.log('• Random number generation');
console.log('• Useful for calculations, games, statistics, and more!');