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

console.log('--- JavaScript Object to JSON String ---');
const person = {
  name: 'Ahsan',
  age: 32,
  designation: 'Software Architect',
  address: {
    lat: 3123,
    lng: 12312,
    street: 'xyz street'
  }
};
const jsonString = JSON.stringify(person);
console.log('Original Object:', person);
console.log('JSON String:', jsonString);

console.log('\n--- Pretty-Printed JSON String ---');
const prettyJsonString = JSON.stringify(person, null, 2);
console.log(prettyJsonString);


console.log('\n--- JSON String to JavaScript Object ---');
const parsedObject = JSON.parse(jsonString);
console.log('Parsed Object:', parsedObject);
console.log('Accessing a property:', parsedObject.address.street);
