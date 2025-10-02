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

console.log('--- Iterating over an Object with for...in ---');
const studentsObject = {
  maxNumbers: 100,
  maths: ['Ahsan', 'Mohsin'],
  physics: ['Saad'],
  chemistry: [],
  greet() {
    console.log('hello');
  }
};

for (const key in studentsObject) {
  console.log('Key:', key);
  console.log('Value:', studentsObject[key]);
  console.log('---');
}
