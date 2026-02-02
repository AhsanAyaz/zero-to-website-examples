const sum = (firstNum, secondNum) => {
    return firstNum + secondNum;
};

const subtract = (firstNum, secondNum) => {
    return firstNum - secondNum;
};

const main = () => {
    const num1 = prompt('Enter first number');
    const num2 = prompt('Enter second number');
    const operator = prompt('Enter operator');
    const num1AsNum = Number(num1);
    const num2AsNum = Number(num2);
    
    if (isNaN(num1AsNum)) {
        alert('Invalid first number');
        return;
    } else if (isNaN(num2AsNum)) {
        alert('Invalid second number');
        return;
    }
    
    let result;
    switch (operator) {
        case '+':
            result = sum(num1AsNum, num2AsNum);
            break;
        case '-':
            result = subtract(num1AsNum, num2AsNum);
            break;
        case '*':
            alert('not implemented for multiplication');
            return;
        case '/':
            alert('not implemented for division');
            return;
        default:
            alert('invalid operator');
            return;
    }
    alert(`Result is ${result}`);
};