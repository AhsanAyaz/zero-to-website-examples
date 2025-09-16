// Function to fetch random user data from the API
const getUsers = async () => {
    const resp = await fetch('https://randomuser.me/api?results=5'); // Fetch 5 random users
    const respJson = await resp.json();
    return respJson.results; // Return the array of user results
};

// Global variables to store template and list element for efficient reuse
let listItemTemplate = null; 
let listEl = null;

const renderUsers = (usersArr) => {
    // Retrieve list element if not already cached
    if (!listEl) {
        listEl = document.getElementById('usersList');
    }

    // Retrieve template element and its content if not already cached
    if (!listItemTemplate) {
        const itemTemplateEl = document.getElementById('userItemTemplate');
        listItemTemplate = itemTemplateEl.content.querySelector('.user-item'); // Get the actual LI element from the template content
    }
    
    usersArr.forEach((userItem) => {
        // Clone the template content (deep clone including all children)
        const itemClone = listItemTemplate.cloneNode(true);

        // Populate dynamic data into the cloned template
        itemClone.querySelector('.user-image').src = userItem.picture.thumbnail;
        const userName = `${userItem.name.first} ${userItem.name.last}`;
        itemClone.querySelector('#userName').textContent = userName;
        itemClone.querySelector('#userEmail').textContent = userItem.email;
        itemClone.querySelector('#userContact').textContent = userItem.phone;

        // Add event listener to the message button
        const messageButton = itemClone.querySelector('.user-message-button');
        messageButton.addEventListener('click', () => {
            console.log(`Message button clicked for: ${userName}`);
            alert(`Message button clicked for: ${userName}`);
        });

        // Append the fully populated clone to the list
        listEl.appendChild(itemClone);
    });
};

// Function to clear all existing user items from the list
const clearList = () => {
    // Select all elements with the class 'user-item' within the list
    const existingItems = listEl.querySelectorAll('.user-item');
    existingItems.forEach(el => el.remove()); // Remove each item
};

// Global variables for show/hide spinner functions for convenience
let reloadButton = null;

const showSpinner = () => {
    if (!reloadButton) {
        reloadButton = document.getElementById('reloadButton');
    }
    reloadButton.classList.add('spin'); // Add spin class to the button
};

const hideSpinner = () => {
    if (!reloadButton) {
        reloadButton = document.getElementById('reloadButton');
    }
    reloadButton.classList.remove('spin'); // Remove spin class from the button
};

// Function to handle reloading user data
const handleReload = () => {
    // Get the reload button element if not already cached
    if (!reloadButton) {
        reloadButton = document.getElementById('reloadButton');
    }

    // Add event listener for click
    reloadButton.addEventListener('click', async () => {
        showSpinner(); // Show spinner before clearing and fetching
        clearList(); // Clear the existing list
        const users = await getUsers(); // Fetch new users
        renderUsers(users); // Render the new users
        hideSpinner(); // Hide spinner after rendering
    });
};

// Main function to initialize the application
const main = async () => {
    showSpinner(); // Show spinner before fetching
    const users = await getUsers();
    renderUsers(users);
    hideSpinner(); // Hide spinner after rendering
    handleReload(); // Set up reload button functionality
};

// Initial call to start the application
main();