function startCalculator() {
    const num1 = prompt('Enter first number');
    const num2 = prompt('Enter second number');

    // Convert string inputs to numbers
    const num1AsNum = Number(num1);
    const num2AsNum = Number(num2);

    // Check if the inputs are valid numbers
    if (isNaN(num1AsNum) || isNaN(num2AsNum)) {
        alert('Invalid input. Please enter numbers only.');
        return;
    }

    // Perform the addition
    const result = num1AsNum + num2AsNum;

    // Display the result
    alert(`Result is ${result}`);
}
