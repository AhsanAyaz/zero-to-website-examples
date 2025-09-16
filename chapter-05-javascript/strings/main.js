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

// Declaring and Defining Strings
const singleQuotes = 'Hello, World!';
const doubleQuotes = "JavaScript is awesome!";
const name = "Muhammad Ahsan";

console.log('Single quotes:', singleQuotes);
console.log('Double quotes:', doubleQuotes);
console.log('Name:', name);

// Mixing Quotation Marks
const mixedQuotes1 = "It's a beautiful day!";
const mixedQuotes2 = 'He said "Hello" to me.';

console.log('Mixed quotes 1:', mixedQuotes1);
console.log('Mixed quotes 2:', mixedQuotes2);

// When Mixing Isn't Enough: The Escape Character
const escaped1 = "She said \"I can't believe it!\"";
const escaped2 = 'It\'s a "wonderful" world.';
const newLine = "First line\nSecond line";
const tab = "Column 1\tColumn 2";

console.log('Escaped quotes 1:', escaped1);
console.log('Escaped quotes 2:', escaped2);
console.log('New line example:\n' + newLine);
console.log('Tab example:', tab);

// Essential String Operations

// Finding the Length of a String
console.log('\nString lengths:');
console.log('Length of name:', name.length);
console.log('Length of empty string:', ''.length);

// Storing Strings in Variables
const greeting = 'Hello';
const target = 'World';
const exclamation = '!';
const fullGreeting = greeting + ', ' + target + exclamation;

console.log('Concatenated greeting:', fullGreeting);

// Strings as Primitives vs. Objects
const primitiveString = "I'm a primitive";
const objectString = new String("I'm an object");

console.log('\nPrimitive vs Object:');
console.log('Primitive:', typeof primitiveString);
console.log('Object:', typeof objectString);

// Slicing and Dicing: Extracting Substrings
const sentence = "JavaScript is a powerful programming language";

console.log('\nSubstring operations:');
console.log('Original:', sentence);
console.log('slice(0, 10):', sentence.slice(0, 10));
console.log('slice(11, 13):', sentence.slice(11, 13));
console.log('substring(0, 10):', sentence.substring(0, 10));
console.log('substr(11, 9):', sentence.substr(11, 9));

// Transforming and Manipulating Strings
console.log('\nString transformations:');
console.log('toUpperCase():', sentence.toUpperCase());
console.log('toLowerCase():', sentence.toLowerCase());
console.log('replace():', sentence.replace('JavaScript', 'Python'));
console.log('trim():', '  spaced out  '.trim());

// Splitting Strings into Arrays
const fruits = "apple,banana,orange,grape";
const fruitArray = fruits.split(',');

console.log('\nString splitting:');
console.log('Original string:', fruits);
console.log('Split array:', fruitArray);

const words = sentence.split(' ');
console.log('Split by spaces:', words);

// Finding Needles in a Haystack: Searching Within Strings
console.log('\nString searching:');
console.log('indexOf("is"):', sentence.indexOf('is'));
console.log('lastIndexOf("a"):', sentence.lastIndexOf('a'));
console.log('includes("powerful"):', sentence.includes('powerful'));
console.log('startsWith("Java"):', sentence.startsWith('Java'));
console.log('endsWith("language"):', sentence.endsWith('language'));

// Template literals (ES6)
const firstName = 'Muhammad';
const lastName = 'Ahsan';
const age = 32;

const templateLiteral = `Hello, my name is ${firstName} ${lastName} and I am ${age} years old.`;
console.log('\nTemplate literal:', templateLiteral);

// Multi-line strings with template literals
const multiLine = `This is line 1
This is line 2
This is line 3`;
console.log('\nMulti-line string:', multiLine);