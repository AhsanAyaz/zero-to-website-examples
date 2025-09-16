// js-intro/main.js

// 1. Select the elements we want to work with
const heading = document.getElementById('firstHeading');
const paragraph = document.getElementById('loremText');
const button = document.getElementById('clicker');

// 2. Manipulate the heading's style
// This is the equivalent of typing this into the console
heading.style.backgroundColor = 'tomato';
heading.style.color = 'white';
heading.style.padding = '1rem';
heading.style.borderRadius = '8px';

// 3. Add an event listener to the button
button.addEventListener('click', () => {
    // Log a message to the console
    console.log('Button was clicked!');

    // Toggle the visibility of the paragraph
    // The hidden property is a boolean, so we can check its value
    if (paragraph.hidden) {
        paragraph.removeAttribute('hidden');
        button.textContent = 'Hide Paragraph';
    } else {
        paragraph.setAttribute('hidden', 'true');
        button.textContent = 'Show Paragraph';
    }
});
