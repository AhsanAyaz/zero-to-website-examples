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

// The Boolean Data Type
const isTrue = true;
const isFalse = false;

console.log('True value:', isTrue);
console.log('False value:', isFalse);
console.log('typeof true:', typeof isTrue);
console.log('typeof false:', typeof isFalse);

// Boolean results from comparisons
console.log('\nComparison results:');
console.log('5 > 3:', 5 > 3); // true
console.log('10 === 10:', 10 === 10); // true
console.log('5 < 3:', 5 < 3); // false
console.log('"hello" === "world":', "hello" === "world"); // false

// Truthy and Falsy Values

// Falsy Values - there are only 6 in JavaScript
console.log('\nFalsy Values (all evaluate to false):');
console.log('Boolean(false):', Boolean(false));
console.log('Boolean(0):', Boolean(0));
console.log('Boolean(-0):', Boolean(-0));
console.log('Boolean(0n):', Boolean(0n)); // BigInt zero
console.log('Boolean(""):', Boolean("")); // Empty string
console.log('Boolean(null):', Boolean(null));
console.log('Boolean(undefined):', Boolean(undefined));
console.log('Boolean(NaN):', Boolean(NaN));

// Testing falsy values in conditions
console.log('\nTesting falsy values in if statements:');
if (!false) console.log('false is falsy');
if (!0) console.log('0 is falsy');
if (!"") console.log('empty string is falsy');
if (!null) console.log('null is falsy');
if (!undefined) console.log('undefined is falsy');
if (!NaN) console.log('NaN is falsy');

// Truthy Values - everything else is truthy
console.log('\nTruthy Values (all evaluate to true):');
console.log('Boolean(true):', Boolean(true));
console.log('Boolean(1):', Boolean(1));
console.log('Boolean(-1):', Boolean(-1));
console.log('Boolean("0"):', Boolean("0")); // String "0" is truthy!
console.log('Boolean("false"):', Boolean("false")); // String "false" is truthy!
console.log('Boolean([]):', Boolean([])); // Empty array is truthy
console.log('Boolean({}):', Boolean({})); // Empty object is truthy
console.log('Boolean(function(){}):', Boolean(function(){})); // Functions are truthy

// Common truthy examples
console.log('\nMore truthy examples:');
console.log('Boolean("hello"):', Boolean("hello"));
console.log('Boolean(42):', Boolean(42));
console.log('Boolean([1, 2, 3]):', Boolean([1, 2, 3]));
console.log('Boolean({name: "John"}):', Boolean({name: "John"}));

// Primitive Booleans vs. Boolean Objects
const primitiveBool = true;
const objectBool = new Boolean(false); // Don't do this!

console.log('\nPrimitive vs Object Booleans:');
console.log('Primitive boolean:', typeof primitiveBool);
console.log('Object boolean:', typeof objectBool);
console.log('Object Boolean(false) is truthy:', Boolean(objectBool)); // true!

// This is confusing - avoid Boolean objects
console.log('Direct comparison:');
console.log('primitiveBool:', primitiveBool);
console.log('objectBool:', objectBool);
console.log('Boolean(objectBool):', Boolean(objectBool)); // true because objects are truthy

// Logical operators with truthy/falsy
console.log('\nLogical operators:');
console.log('true && "hello":', true && "hello"); // "hello"
console.log('false && "hello":', false && "hello"); // false
console.log('true || "hello":', true || "hello"); // true
console.log('false || "hello":', false || "hello"); // "hello"
console.log('!"hello":', !"hello"); // false
console.log('!"":', !""); // true

// Practical examples
console.log('\nPractical examples:');

// Default values using ||
const username = "" || "Guest";
console.log('Username with fallback:', username);

const userAge = 0 || 25;
console.log('Age with fallback:', userAge);

// Short-circuit evaluation
const user = { name: "John" };
user.name && console.log('User has a name:', user.name);

// Converting to boolean explicitly
console.log('\nExplicit boolean conversion:');
console.log('!!1:', !!1); // true
console.log('!!0:', !!0); // false
console.log('!!"hello":', !!"hello"); // true
console.log('!!"":', !!""); // false

// Ternary operator with truthy/falsy
const message = true ? "Success!" : "Failure!";
console.log('Ternary result:', message);

const status = 0 ? "Has value" : "No value";
console.log('Falsy ternary:', status);