// Selecting Elements from the DOM

// Select by ID
const heading = document.getElementById('mainHeading');
const paragraph = document.getElementById('paragraph');
const button = document.getElementById('myBtn');
const output = document.getElementById('output');

console.log('Selected heading:', heading);

// Manipulating DOM Elements

// Change text content
heading.textContent = 'DOM Manipulation Demo';
paragraph.textContent = 'This paragraph was changed by JavaScript!';

// Change styles
heading.style.color = 'blue';
heading.style.backgroundColor = 'lightyellow';
paragraph.style.fontSize = '18px';
paragraph.style.fontWeight = 'bold';

// Change attributes
heading.setAttribute('title', 'This is a modified heading');

// A More Dynamic Example: A Click Counter
let clickCount = 0;

function updateCounter() {
    clickCount++;
    output.textContent = `Button clicked ${clickCount} times`;
    
    // Change button text based on click count
    if (clickCount === 1) {
        button.textContent = 'Clicked once!';
    } else if (clickCount >= 10) {
        button.textContent = 'Wow, lots of clicks!';
        button.style.backgroundColor = 'green';
        button.style.color = 'white';
    } else {
        button.textContent = `Click me again! (${clickCount})`;
    }
}

// Add event listener
button.addEventListener('click', updateCounter);

// Manipulating lists
const itemList = document.getElementById('itemList');

// Add new items to the list
const newItem = document.createElement('li');
newItem.textContent = 'Item 3 (Added by JavaScript)';
itemList.appendChild(newItem);

// Add another item
const anotherItem = document.createElement('li');
anotherItem.textContent = 'Item 4 (Also added by JavaScript)';
anotherItem.style.color = 'red';
itemList.appendChild(anotherItem);

// Select multiple elements
const allListItems = itemList.getElementsByTagName('li');
console.log('Number of list items:', allListItems.length);

// Change the first item
allListItems[0].style.backgroundColor = 'lightblue';

console.log('DOM manipulation complete! Try clicking the button.');