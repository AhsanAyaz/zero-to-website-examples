// Helper script to redirect console.log to the UI
(function () {
    const output = document.getElementById('output');
    const oldLog = console.log;
    console.log = function (...args) {
        oldLog.apply(console, args);
        const message = args.map(arg => {
            if (arg === window) return '[Global Window Object]';
            if (typeof arg === 'object' && arg !== null) return JSON.stringify(arg, null, 2);
            return arg;
        }).join(' ');
        output.textContent += message + '\n';
    };
})();

console.log('--- `this` in the Global Context ---');
console.log(this);

console.log('\n--- `this` in a Standard Function ---');
function showThis() {
  console.log(this);
}
showThis();

console.log('\n--- `this` in an Object Method ---');
const person = {
  id: "abc123",
  greet: function() {
    console.log('hello from person: ' + this.id);
    console.log(this);
  }
};
person.greet();

console.log('\n--- `this` in an Arrow Function Method ---');
const personWithArrow = {
  id: "xyz987",
  greet: () => {
    // 'this' here is inherited from the global scope, not the object
    console.log('hello from person with arrow: ' + this.id); 
    console.log(this);
  }
};
personWithArrow.greet();
