// Select the button from the DOM
const button = document.querySelector('button');

// Add a click event listener to the button
button.addEventListener('click', () => {
    // 1. Use prompt() to get user input
    const userName = prompt('Please enter your name:');

    // 2. Check the response from the prompt
    if (userName === null) {
        // User clicked "Cancel"
        alert('You canceled the prompt.');
        return; // Exit the function
    } else if (userName === '') {
        // User clicked "OK" without entering text
        alert('You did not enter a name.');
    } else {
        // User entered a name and clicked "OK"
        alert('Hello, ' + userName + '!');
    }

    // 3. Use confirm() to ask a yes/no question
    const shouldContinue = confirm('Do you want to continue to the next step?');

    // 4. Check the boolean response from confirm()
    if (shouldContinue) {
        alert('Great! Proceeding to the next step.');
    } else {
        alert('Action canceled. Have a good day!');
    }
});

// You can still have an initial alert if you want
alert('Click the button to start the dialog examples!');
