const printOutput = (applesArr) => {
  const message = `We have ${applesArr.length} apples`;
  console.log(message);
};

const main = () => {
  debugger; // This will automatically pause execution when DevTools is open
  const fruits = ['apple', 'grapes', 'apple', 'mango', 'apple'];
  const apples = [];

  for (let i = 0; i < fruits.length; i++) {
    // Set a breakpoint on the next line in your browser's developer tools
    if (fruits[i] === 'apple') {
      apples.push(fruits[i]);
    }
  }
  printOutput(apples);
};

main();
