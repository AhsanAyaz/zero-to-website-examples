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

// JavaScript break and continue Statements

console.log('=== Understanding break and continue ===');

// Example 1: The Problem - Inefficient Search
console.log('\n--- Problem: Inefficient search without break ---');
const fruits = ['apple', 'mango', 'banana'];
let fruitFound = false;
let searchTerm = 'apple';

console.log('Searching for:', searchTerm);
for (let i = 0; i < fruits.length; i++) {
    console.log(`Checking index ${i}: ${fruits[i]}`);
    if (fruits[i] === searchTerm) {
        fruitFound = true;
        console.log('✓ Found it!');
        // Notice: loop continues even after finding the item
    }
}
console.log(`Search completed. Found: ${fruitFound}`);
console.log('Notice how it checked all items even after finding the target.');

// Example 2: The Solution - Using break for Early Exit
console.log('\n--- Solution: Efficient search with break ---');
const fruits2 = ['apple', 'mango', 'banana'];
let fruitFound2 = false;

console.log('Searching for:', searchTerm);
for (let i = 0; i < fruits2.length; i++) {
    console.log(`Checking index ${i}: ${fruits2[i]}`);
    if (fruits2[i] === searchTerm) {
        fruitFound2 = true;
        console.log('✓ Found it!');
        break; // Exit the loop immediately
    }
}
console.log(`Search completed with break. Found: ${fruitFound2}`);
console.log('Notice how it stopped immediately after finding the target.');

// Example 3: Break in different scenarios
console.log('\n--- More break examples ---');

// Finding first even number
const numbers = [1, 3, 7, 8, 9, 12, 15];
console.log('Finding first even number in:', numbers);
for (let i = 0; i < numbers.length; i++) {
    console.log(`Checking: ${numbers[i]}`);
    if (numbers[i] % 2 === 0) {
        console.log(`✓ First even number found: ${numbers[i]}`);
        break;
    }
}

// Password attempt limit
console.log('\n--- Password attempt simulation ---');
const correctPassword = 'secret123';
const attempts = ['wrong1', 'wrong2', 'secret123', 'neverchecked'];

for (let i = 0; i < attempts.length; i++) {
    console.log(`Attempt ${i + 1}: Trying password "${attempts[i]}"`);
    
    if (attempts[i] === correctPassword) {
        console.log('✓ Correct password! Access granted.');
        break; // Stop trying more passwords
    } else {
        console.log('✗ Incorrect password.');
    }
}

// Example 4: Using continue to Skip Items
console.log('\n--- Using continue to skip items ---');
const fruitsWithMango = ['apple', 'mango', 'banana', 'orange'];

console.log('Processing fruits, but skipping mango:');
for (let i = 0; i < fruitsWithMango.length; i++) {
    const fruit = fruitsWithMango[i];
    
    if (fruit === 'mango') {
        console.log(`Skipping ${fruit} (don't like mangoes!)`);
        continue; // Skip the rest of this iteration
    }
    
    console.log(`Processing ${fruit}... Done!`);
}

// Example 5: Continue with Numbers - Skip Negative
console.log('\n--- Processing positive numbers only ---');
const mixedNumbers = [5, -2, 8, -7, 3, -1, 9];

console.log('Processing only positive numbers:');
let sum = 0;
for (let i = 0; i < mixedNumbers.length; i++) {
    const num = mixedNumbers[i];
    
    if (num < 0) {
        console.log(`Skipping negative number: ${num}`);
        continue;
    }
    
    console.log(`Adding positive number: ${num}`);
    sum += num;
}
console.log(`Total sum of positive numbers: ${sum}`);

// Example 6: Continue in Validation
console.log('\n--- Email validation with continue ---');
const emails = ['user@domain.com', 'invalid-email', 'admin@site.org', 'bad.email', 'test@example.com'];
const validEmails = [];

console.log('Validating email addresses:');
for (let i = 0; i < emails.length; i++) {
    const email = emails[i];
    
    // Simple email validation (contains @ and .)
    if (!email.includes('@') || !email.includes('.')) {
        console.log(`❌ Invalid email: ${email} - skipping`);
        continue; // Skip invalid emails
    }
    
    console.log(`✅ Valid email: ${email} - adding to list`);
    validEmails.push(email);
}
console.log('Valid emails found:', validEmails);

// Example 7: Nested loops with break and continue
console.log('\n--- Nested loops example ---');
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log('Finding number 6 in matrix:');
let found = false;
for (let row = 0; row < matrix.length; row++) {
    console.log(`Checking row ${row}:`, matrix[row]);
    
    for (let col = 0; col < matrix[row].length; col++) {
        const value = matrix[row][col];
        
        if (value === 6) {
            console.log(`✓ Found 6 at position [${row}][${col}]`);
            found = true;
            break; // Break inner loop
        }
    }
    
    if (found) {
        break; // Break outer loop
    }
}

// Example 8: While loop with break and continue
console.log('\n--- Break and continue in while loops ---');
let counter = 0;
const maxAttempts = 10;

console.log('Processing numbers 1-10, skipping multiples of 3:');
while (counter < maxAttempts) {
    counter++;
    
    // Skip multiples of 3
    if (counter % 3 === 0) {
        console.log(`Skipping ${counter} (multiple of 3)`);
        continue;
    }
    
    // Stop at 8
    if (counter === 8) {
        console.log(`Reached ${counter}, stopping early`);
        break;
    }
    
    console.log(`Processing number: ${counter}`);
}

// Example 9: Practical use case - Menu system
console.log('\n--- Menu system simulation ---');
const menuItems = ['home', 'admin', 'about', 'secret', 'contact', 'hidden'];
const userRole = 'user'; // user doesn't have admin access

console.log('Displaying menu items for user role:', userRole);
for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];
    
    // Skip admin and secret items for regular users
    if (userRole === 'user' && (item === 'admin' || item === 'secret' || item === 'hidden')) {
        console.log(`Skipping ${item} (no access)`);
        continue;
    }
    
    console.log(`✓ Showing menu item: ${item}`);
}

// Summary
console.log('\n=== Summary ===');
console.log('break statement:');
console.log('• Exits the entire loop immediately');
console.log('• Use when you found what you\'re looking for');
console.log('• Use when a condition is met that makes further iteration unnecessary');
console.log('• Improves performance by avoiding unnecessary iterations');

console.log('\ncontinue statement:');
console.log('• Skips the rest of the current iteration only');
console.log('• Moves to the next iteration of the loop');
console.log('• Use when you want to skip certain items but continue with others');
console.log('• Useful for filtering or conditional processing');