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

// The Challenge of Repetition: Crafting Unique Entities
console.log('Creating objects the old way:');

// Without classes - repetitive object creation
const student1 = {
    name: 'Ali',
    age: 20,
    grade: 'A',
    introduce: function() {
        console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old.`);
    }
};

const student2 = {
    name: 'Sara',
    age: 19,
    grade: 'B',
    introduce: function() {
        console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old.`);
    }
};

student1.introduce();
student2.introduce();

// Introducing Classes: The Blueprint for Objects

console.log('\nUsing classes - much better approach:');

// Understanding Class Components
class Student {
    // The Constructor: Personalizing Your Objects
    constructor(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    
    // Adding More Behavior: Expanding Class Functionality
    introduce() {
        console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old.`);
    }
    
    study(subject) {
        console.log(`${this.name} is studying ${subject}.`);
    }
    
    getGradeInfo() {
        console.log(`${this.name}'s current grade is ${this.grade}.`);
    }
}

// Creating Objects (Instances) from a Class
const student3 = new Student('Ahmed', 21, 'A');
const student4 = new Student('Fatima', 20, 'B+');
const student5 = new Student('Omar', 22, 'A-');

console.log('Students created from class:');
student3.introduce();
student4.introduce();
student5.introduce();

// Using methods
console.log('\nUsing class methods:');
student3.study('JavaScript');
student4.study('Mathematics');
student5.getGradeInfo();

// More complex class example
class Car {
    constructor(make, model, year, color) {
        this.make = make;
        this.model = model;
        this.year = year;
        this.color = color;
        this.isRunning = false;
        this.speed = 0;
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            console.log(`${this.year} ${this.make} ${this.model} is now running.`);
        } else {
            console.log(`${this.make} ${this.model} is already running.`);
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            this.speed = 0;
            console.log(`${this.make} ${this.model} has stopped.`);
        } else {
            console.log(`${this.make} ${this.model} is already stopped.`);
        }
    }
    
    accelerate(increment = 10) {
        if (this.isRunning) {
            this.speed += increment;
            console.log(`${this.make} ${this.model} is now going ${this.speed} km/h.`);
        } else {
            console.log(`Start the ${this.make} ${this.model} first!`);
        }
    }
    
    getInfo() {
        return `${this.year} ${this.color} ${this.make} ${this.model}`;
    }
}

console.log('\nCar class demonstration:');
const car1 = new Car('Toyota', 'Camry', 2022, 'Blue');
const car2 = new Car('Honda', 'Civic', 2021, 'Red');

console.log('Car 1:', car1.getInfo());
console.log('Car 2:', car2.getInfo());

car1.start();
car1.accelerate(20);
car1.accelerate(15);
car1.stop();

car2.accelerate(10); // This should warn that car isn't started
car2.start();
car2.accelerate(25);

// Memory Efficiency and Shared Methods
console.log('\nMemory efficiency:');
console.log('All Student instances share the same methods:');
console.log('student3.introduce === student4.introduce:', student3.introduce === student4.introduce);

// Class inheritance example
class GraduateStudent extends Student {
    constructor(name, age, grade, researchTopic) {
        super(name, age, grade); // Call parent constructor
        this.researchTopic = researchTopic;
    }
    
    introduce() {
        super.introduce(); // Call parent method
        console.log(`I'm researching ${this.researchTopic}.`);
    }
    
    presentResearch() {
        console.log(`${this.name} is presenting research on ${this.researchTopic}.`);
    }
}

console.log('\nClass inheritance example:');
const gradStudent = new GraduateStudent('Dr. Hassan', 28, 'PhD', 'Machine Learning');
gradStudent.introduce();
gradStudent.presentResearch();
gradStudent.study('Advanced Algorithms');

// Static methods
class MathUtils {
    static add(a, b) {
        return a + b;
    }
    
    static multiply(a, b) {
        return a * b;
    }
    
    static pi = 3.14159;
}

console.log('\nStatic methods and properties:');
console.log('MathUtils.add(5, 3):', MathUtils.add(5, 3));
console.log('MathUtils.multiply(4, 7):', MathUtils.multiply(4, 7));
console.log('MathUtils.pi:', MathUtils.pi);

// Private fields (modern JavaScript)
class BankAccount {
    #balance = 0; // Private field
    
    constructor(accountHolder) {
        this.accountHolder = accountHolder;
    }
    
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
        }
    }
    
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
        } else {
            console.log('Insufficient funds or invalid amount');
        }
    }
    
    getBalance() {
        return this.#balance;
    }
}

console.log('\nPrivate fields example:');
const account = new BankAccount('John Doe');
account.deposit(1000);
account.withdraw(250);
console.log('Current balance:', account.getBalance());
// console.log(account.#balance); // This would cause an error - private field