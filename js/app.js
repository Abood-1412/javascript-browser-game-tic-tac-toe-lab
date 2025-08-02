/*-------------------------------- Constants --------------------------------*/
const board = ['' , '', '', '', '', '', '', '', ''];
let turn = 'X';
let winner = false;
let tie = false;
const squareEls = document.querySelectorAll('.square');
const messageEl = document.getElementById('.message');
console.log(messageEl);
const winningCombos = [
    [0, 1, 2], // Row 1
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3
    [0, 3, 6], // Column 1
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3
    [0, 4, 8], // Diagonal 1
    [2, 4, 6]  // Diagonal 2
];
/*---------------------------- Variables (state) ----------------------------*/


/*------------------------ Cached Element References ------------------------*/



/*-------------------------------- Functions --------------------------------*/

function init() 
{
    console.log('init');
    render();
}

function render() {
    console.log('render');
    updateBoard();
    updateMessage();
}

function updateBoard() {

    board.forEach((square, idx) => {
        squareEls[idx].textContent = square;

        // Reset class
    square.classList.remove('x', 'o');

    // Update text
    square.textContent = squareValue || '';


        if (square === 'X') {
            squareEls.style.color = 'blue';
        } else if (square === 'O') {
            squareEls.style.color = 'red';
        } else {
            squareEls.style.color = 'black';
        }
    });
        

    
}

function updateMessage() {
    if (winner && tie === false) {
        // game is still in progress
        messageEl.textContent = `Player ${turn} Turn!`;

    }else if(winner === false && tie === true) {
        // game is a tie
        messageEl.textContent = 'Tie Game!';
    } else {
        // game is over
        messageEl.textContent = `Player ${winner} Wins!`;
    }
}

function handleClick(event) {
    
    const squareIndex = parseInt(event.target.id.replace('square', '')); // Get the index of the clicked square
    if (board[squareIndex] || winner) return; // Ignore if square is already filled or game is over
    placePiece(squareIndex); // Place the piece in the clicked square
    board[squareIndex] = turn; // Update the board with the current player's turn
    turn = turn === 'X' ? 'O' : 'X'; // Switch turns
    checkWinner(); // Check for a winner after the move
    checkTie(); // Check for a tie
    render(); // Re-render the game state
}
/*
function checkWinner() {
    for (let combo of winningCombos) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winner = board[a];
            return;
        }
    }
    if (board.every(square => square !== '')) {
        tie = true;
    } else {
        tie = false;
    }
    winner = false;
}
function checkTie() {
    if (board.every(square => square !== '')) {
        tie = true;
    } else {
        tie = false;
    }
}
*/
function placePiece(Index) {
    if (board[Index] || winner) return; // Ignore if Index is already filled or game is over
    board[Index] = turn; // Update the board with the current player's turn
    turn = turn === 'X' ? 'O' : 'X'; // Switch turns
    checkWinner(); // Check for a winner after the move
    checkTie(); // Check for a tie
    render(); // Re-render the game state
}
/*----------------------------- Event Listeners -----------------------------*/

square.addEventListener('click', handleClick);

init();










//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
