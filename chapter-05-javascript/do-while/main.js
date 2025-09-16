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

// Understanding the do...while Loop


// The key difference: do...while executes at least ONCE

console.log('Demonstrating do...while vs while:');

// Example 1: Regular while loop - might not execute at all
let counter1 = 5;
console.log('\n--- Regular while loop with counter starting at 5 ---');
while (counter1 < 3) {
    console.log('This will never execute because counter1 (5) is not less than 3');
    counter1++;
}
console.log('While loop finished. Counter1 is:', counter1);

// Example 2: do...while loop - executes at least once
let counter2 = 5;
console.log('\n--- Do...while loop with counter starting at 5 ---');
do {
    console.log('This executes at least once, even though condition is false. Counter2:', counter2);
    counter2++;
} while (counter2 < 3);
console.log('Do...while loop finished. Counter2 is:', counter2);

// Example 3: Practical use case - Game menu simulation
console.log('\n--- Game Menu Simulation ---');
let gameRound = 1;
let playAgain = false;

do {
    console.log(`Playing game round ${gameRound}!`);
    console.log('Game finished!');
    
    // Simulate asking user if they want to play again
    // In real app, this would be: playAgain = confirm('Play again?');
    playAgain = gameRound < 3; // For demo: play 3 rounds
    
    if (playAgain) {
        console.log('Player chose to play again!');
    } else {
        console.log('Player chose not to play again.');
    }
    
    gameRound++;
} while (playAgain);

console.log(`Game ended after ${gameRound - 1} rounds.`);

// Example 4: Input validation simulation
console.log('\n--- Input Validation Simulation ---');
let attempts = 0;
let validInput = false;
const maxAttempts = 3;

do {
    attempts++;
    console.log(`Attempt ${attempts}: Checking user input...`);
    
    // Simulate different input attempts
    if (attempts === 1) {
        console.log('Input: "abc" - Invalid! Must be a number.');
        validInput = false;
    } else if (attempts === 2) {
        console.log('Input: "-5" - Invalid! Must be positive.');
        validInput = false;
    } else {
        console.log('Input: "42" - Valid!');
        validInput = true;
    }
    
    if (!validInput && attempts < maxAttempts) {
        console.log('Please try again...');
    }
    
} while (!validInput && attempts < maxAttempts);

if (validInput) {
    console.log('Success! Valid input received.');
} else {
    console.log('Maximum attempts reached. Giving up.');
}

// Example 5: Processing items until a condition
console.log('\n--- Processing items example ---');
const items = ['task1', 'task2', 'task3'];
let itemIndex = 0;
let allItemsProcessed = false;

do {
    if (itemIndex < items.length) {
        console.log(`Processing: ${items[itemIndex]}`);
        itemIndex++;
        
        // Check if we've processed all items
        allItemsProcessed = itemIndex >= items.length;
        
        if (allItemsProcessed) {
            console.log('All items have been processed!');
        }
    } else {
        allItemsProcessed = true;
    }
} while (!allItemsProcessed);

// Example 6: Random number generation until target
console.log('\n--- Random number generation until target ---');
let randomNum;
let tries = 0;
const target = 7;

do {
    tries++;
    randomNum = Math.floor(Math.random() * 10) + 1; // Random 1-10
    console.log(`Try ${tries}: Generated ${randomNum}`);
} while (randomNum !== target);

console.log(`Hit target ${target} after ${tries} tries using do...while!`);

// Summary
console.log('\n--- Summary ---');
console.log('Use do...while when:');
console.log('1. You need the code to run at least once');
console.log('2. You want to show a menu or prompt before checking a condition');
console.log('3. You need to validate user input (ask at least once)');
console.log('4. You want to process items and check afterwards if done');