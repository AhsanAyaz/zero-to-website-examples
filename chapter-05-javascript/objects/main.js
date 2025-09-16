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

// Creating an Object
const person = {
    name: 'Muhammad Ahsan',
    age: 32,
    city: 'Karachi',
    profession: 'Developer'
};

console.log('Person object:', person);

// Working with Object Properties

// Accessing Properties - Dot notation
console.log('Name:', person.name);
console.log('Age:', person.age);

// Accessing Properties - Bracket notation
console.log('City:', person['city']);
console.log('Profession:', person['profession']);

// Modifying and Adding Properties
person.age = 33; // Modify existing property
person.email = 'ahsan@example.com'; // Add new property

console.log('After modifications:', person);

// Deleting Properties
delete person.city;
console.log('After deleting city:', person);

// A Note on const and Objects
const car = {
    brand: 'Toyota',
    model: 'Camry'
};

// This works - modifying properties
car.year = 2020;
car.color = 'blue';
console.log('Modified car:', car);

// This would cause an error:
// car = { brand: 'Honda' }; // TypeError: Assignment to constant variable

// Advanced Object Structures

// Nested Objects
const student = {
    name: 'Ali Ahmed',
    age: 20,
    address: {
        street: '123 Main St',
        city: 'Lahore',
        country: 'Pakistan'
    },
    courses: ['JavaScript', 'HTML', 'CSS']
};

console.log('Student:', student);
console.log('Student street:', student.address.street);
console.log('First course:', student.courses[0]);

// Methods: Functions Inside Objects
const calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    },
    multiply: function(a, b) {
        return a * b;
    }
};

console.log('Calculator add(5, 3):', calculator.add(5, 3));
console.log('Calculator subtract(10, 4):', calculator.subtract(10, 4));
console.log('Calculator multiply(6, 7):', calculator.multiply(6, 7));

// Modern method syntax
const modernCalculator = {
    divide(a, b) {
        return a / b;
    },
    power(base, exponent) {
        return Math.pow(base, exponent);
    }
};

console.log('Modern divide(20, 4):', modernCalculator.divide(20, 4));
console.log('Modern power(2, 8):', modernCalculator.power(2, 8));