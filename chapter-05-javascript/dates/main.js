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

// JavaScript Date Objects

console.log('=== JavaScript Date Objects ===');

// Creating Date Objects
console.log('\n--- Creating Date Objects ---');

// Current date and time
const now = new Date();
console.log('Current date and time:', now);

// Basic date format breakdown
console.log('Date format breakdown:');
console.log('toString():', now.toString());
console.log('toDateString():', now.toDateString());
console.log('toTimeString():', now.toTimeString());

// Creating dates from milliseconds (Unix timestamp)
console.log('\n--- Creating dates from milliseconds ---');
const epochStart = new Date(0); // Unix Epoch: January 1, 1970
console.log('Unix Epoch (0):', epochStart);

const oneSecondLater = new Date(1000); // 1000 milliseconds = 1 second
console.log('One second after epoch:', oneSecondLater);

const oneMinuteLater = new Date(60000); // 60000 milliseconds = 1 minute
console.log('One minute after epoch:', oneMinuteLater);

// Creating specific dates
console.log('\n--- Creating specific dates ---');

// Using individual components (year, month, day, hour, minute, second, millisecond)
// Note: Month is 0-indexed (0 = January, 11 = December)
const specificDate = new Date(2023, 5, 23, 4, 57, 30, 500);
console.log('Specific date (2023, June 23, 4:57:30.500):', specificDate);

const christmas2023 = new Date(2023, 11, 25); // December 25, 2023
console.log('Christmas 2023:', christmas2023);

const newYear2024 = new Date(2024, 0, 1); // January 1, 2024
console.log('New Year 2024:', newYear2024);

// Creating dates from date strings
console.log('\n--- Creating dates from strings ---');

const fromString1 = new Date('2023-12-25');
console.log('From "2023-12-25":', fromString1);

const fromString2 = new Date('December 25, 2023');
console.log('From "December 25, 2023":', fromString2);

const fromString3 = new Date('2023-12-25T14:30:00');
console.log('From "2023-12-25T14:30:00":', fromString3);

// Getting Date Components
console.log('\n--- Getting Date Components ---');

const sampleDate = new Date(2023, 5, 15, 14, 30, 45); // June 15, 2023, 2:30:45 PM
console.log('Sample date:', sampleDate);

console.log('Year:', sampleDate.getFullYear());
console.log('Month (0-11):', sampleDate.getMonth());
console.log('Month name:', ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][sampleDate.getMonth()]);
console.log('Day of month:', sampleDate.getDate());
console.log('Day of week (0-6):', sampleDate.getDay());
console.log('Day name:', ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][sampleDate.getDay()]);
console.log('Hours (24-hour):', sampleDate.getHours());
console.log('Minutes:', sampleDate.getMinutes());
console.log('Seconds:', sampleDate.getSeconds());
console.log('Milliseconds:', sampleDate.getMilliseconds());

// Setting Date Components
console.log('\n--- Setting Date Components ---');

const mutableDate = new Date(2023, 0, 1); // Start with January 1, 2023
console.log('Original date:', mutableDate);

mutableDate.setFullYear(2024);
console.log('After setFullYear(2024):', mutableDate);

mutableDate.setMonth(5); // June (0-indexed)
console.log('After setMonth(5) - June:', mutableDate);

mutableDate.setDate(15);
console.log('After setDate(15):', mutableDate);

mutableDate.setHours(10);
mutableDate.setMinutes(30);
mutableDate.setSeconds(0);
console.log('After setting time to 10:30:00:', mutableDate);

// Date Arithmetic
console.log('\n--- Date Arithmetic ---');

const startDate = new Date(2023, 5, 15); // June 15, 2023
console.log('Start date:', startDate);

// Adding days
const oneWeekLater = new Date(startDate);
oneWeekLater.setDate(startDate.getDate() + 7);
console.log('One week later:', oneWeekLater);

// Adding months
const oneMonthLater = new Date(startDate);
oneMonthLater.setMonth(startDate.getMonth() + 1);
console.log('One month later:', oneMonthLater);

// Adding years
const oneYearLater = new Date(startDate);
oneYearLater.setFullYear(startDate.getFullYear() + 1);
console.log('One year later:', oneYearLater);

// Calculating differences
console.log('\n--- Calculating Date Differences ---');

const date1 = new Date(2023, 0, 1); // January 1, 2023
const date2 = new Date(2023, 11, 31); // December 31, 2023

const timeDifference = date2.getTime() - date1.getTime();
const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

console.log('Date 1:', date1.toDateString());
console.log('Date 2:', date2.toDateString());
console.log('Difference in milliseconds:', timeDifference);
console.log('Difference in days:', daysDifference);

// Age calculation
const birthDate = new Date(1990, 4, 15); // May 15, 1990
const today = new Date();
const ageInMilliseconds = today - birthDate;
const ageInYears = Math.floor(ageInMilliseconds / (1000 * 60 * 60 * 24 * 365.25));

console.log('\nAge calculation:');
console.log('Birth date:', birthDate.toDateString());
console.log('Today:', today.toDateString());
console.log('Age in years:', ageInYears);

// Date Formatting
console.log('\n--- Date Formatting ---');

const formatDate = new Date(2023, 5, 15, 14, 30, 45);

// Built-in formatting methods
console.log('toString():', formatDate.toString());
console.log('toDateString():', formatDate.toDateString());
console.log('toTimeString():', formatDate.toTimeString());
console.log('toISOString():', formatDate.toISOString());
console.log('toLocaleDateString():', formatDate.toLocaleDateString());
console.log('toLocaleTimeString():', formatDate.toLocaleTimeString());
console.log('toLocaleString():', formatDate.toLocaleString());

// Custom formatting
function formatCustomDate(date) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month} ${year}`;
}

console.log('Custom format:', formatCustomDate(formatDate));

// Practical Examples
console.log('\n--- Practical Examples ---');

// 1. Check if today is a weekend
const todayCheck = new Date();
const dayOfWeek = todayCheck.getDay();
const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sunday = 0, Saturday = 6

console.log(`Today is ${isWeekend ? 'a' : 'not a'} weekend`);

// 2. Days until next birthday
function daysUntilBirthday(birthMonth, birthDay) {
    const today = new Date();
    const currentYear = today.getFullYear();
    
    // Create birthday for this year
    let birthday = new Date(currentYear, birthMonth, birthDay);
    
    // If birthday already passed this year, use next year
    if (birthday < today) {
        birthday.setFullYear(currentYear + 1);
    }
    
    const timeDiff = birthday - today;
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    return daysDiff;
}

const daysUntilMyBirthday = daysUntilBirthday(4, 15); // May 15 (month 4 = May)
console.log(`Days until next birthday (May 15): ${daysUntilMyBirthday}`);

// 3. Time since project started (example)
const projectStart = new Date(2023, 0, 1); // January 1, 2023
const projectTime = now - projectStart;
const projectDays = Math.floor(projectTime / (1000 * 60 * 60 * 24));

console.log(`Project has been running for ${projectDays} days since ${projectStart.toDateString()}`);

// 4. Working hours calculator
function isWorkingHours(date) {
    const hour = date.getHours();
    const day = date.getDay();
    
    // Check if it's a weekday (Monday = 1, Friday = 5)
    const isWeekday = day >= 1 && day <= 5;
    
    // Check if it's between 9 AM and 5 PM
    const isDuringWorkHours = hour >= 9 && hour < 17;
    
    return isWeekday && isDuringWorkHours;
}

const workingHoursTest = new Date(2023, 5, 15, 14, 0); // Thursday, 2 PM
console.log(`${workingHoursTest.toLocaleString()} is ${isWorkingHours(workingHoursTest) ? '' : 'not '}during working hours`);

// 5. Countdown timer function
function getTimeUntil(targetDate) {
    const now = new Date();
    const timeDiff = targetDate - now;
    
    if (timeDiff <= 0) {
        return 'Time has passed!';
    }
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    return `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

const newYearNext = new Date(new Date().getFullYear() + 1, 0, 1);
console.log(`Time until next New Year: ${getTimeUntil(newYearNext)}`);

// Summary
console.log('\n=== Summary ===');
console.log('JavaScript Date objects can:');
console.log('• Create dates for current time: new Date()');
console.log('• Create specific dates: new Date(year, month, day, ...)');
console.log('• Parse date strings: new Date("2023-12-25")');
console.log('• Get/set individual components (year, month, day, etc.)');
console.log('• Perform date arithmetic and comparisons');
console.log('• Format dates in various ways');
console.log('• Calculate time differences and intervals');