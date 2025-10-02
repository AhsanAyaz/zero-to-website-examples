// Define possible moves as constants
const MOVES = {
    FRONT: 'front',
    BACK: 'back'
};

// Define paths to move sources
const MOVES_SOURCES = {
    FRONT: './images/front.svg',
    BACK: './images/back.svg'
};

// Player objects to hold their current move
const comp1 = { move: MOVES.FRONT };
const comp2 = { move: MOVES.BACK };
const player1 = { move: MOVES.FRONT };

const getRandomIndex = () => {
    return Math.random() > 0.5 ? 1 : 0;
};

const calculateMoves = () => {
    const moves = [MOVES.FRONT, MOVES.BACK];
    comp1.move = moves[getRandomIndex()];
    comp2.move = moves[getRandomIndex()];

    const userMove = prompt("Enter your move. front/back");

    if (userMove === null || (userMove.toLowerCase() !== MOVES.FRONT && userMove.toLowerCase() !== MOVES.BACK)) {
        alert("Invalid move");
        throw new Error("Invalid move");
    }
    player1.move = userMove.toLowerCase();
};

const render = () => {
    const comp1Img = document.getElementById('comp1');
    const comp2Img = document.getElementById('comp2');
    const player1Img = document.getElementById('player1');

    comp1Img.src = comp1.move === MOVES.FRONT ? MOVES_SOURCES.FRONT : MOVES_SOURCES.BACK;
    comp2Img.src = comp2.move === MOVES.FRONT ? MOVES_SOURCES.FRONT : MOVES_SOURCES.BACK;
    player1Img.src = player1.move === MOVES.FRONT ? MOVES_SOURCES.FRONT : MOVES_SOURCES.BACK;
};

const announceWinner = (move, players, index) => {
    const winner = players[index];
    const message = `${winner} is the winner. Because they chose ${move}.`;
    alert(message);
};

const calculateWinner = () => {
    const allMoves = [comp1.move, comp2.move, player1.move];
    const players = ['Computer 1', 'Computer 2', 'Player 1'];

    const allMovesAreFront = allMoves.every(move => move === MOVES.FRONT);
    const allMovesAreBack = allMoves.every(move => move === MOVES.BACK);

    if (allMovesAreFront || allMovesAreBack) {
        alert("No body won");
        return;
    }

    const results = { FRONT: [], BACK: [] };
    allMoves.forEach((move, index) => {
        results[move.toUpperCase()].push(index);
    });

    if (results.FRONT.length === 1) {
        announceWinner(MOVES.FRONT, players, results.FRONT[0]);
    } else if (results.BACK.length === 1) {
        announceWinner(MOVES.BACK, players, results.BACK[0]);
    }
};

const main = () => {
    try {
        calculateMoves();
        render();
        setTimeout(() => {
            calculateWinner();
            setTimeout(() => {
                const again = confirm("Do you want to play again?");
                if (again) {
                    main();
                }
            }, 1500);
        }, 100);
    } catch (error) {
        console.error(error.message);
    }
};

// Initial call to start the game when the page loads, or you can tie it to a button.
// For this example, let's tie it to a button to avoid immediate prompts.
document.querySelector('h1').insertAdjacentHTML('afterend', '<button onclick="main()">Start Game</button>');
