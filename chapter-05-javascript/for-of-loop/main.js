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

console.log('--- Iterating over an Array with for...of ---');
const students = ['Ahsan', 'Saad', 'Mohsin'];

for (const value of students) {
  console.log(value);
}

console.log('\n--- Iterating over a String with for...of ---');
const myString = "Hello";
for (const char of myString) {
    console.log(char);
}
