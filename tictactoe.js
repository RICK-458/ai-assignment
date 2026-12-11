
let board = [
    ' ', ' ', ' ',
    ' ', ' ', ' ',
    ' ', ' ', ' '
];

function printBoard() {
    for (let i = 0; i < 9; i += 3) {
        console.log(board.slice(i, i + 3).join(" | "));
        if (i < 6) console.log("---------");
    }
}

function checkWinner() {
    const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let [a, b, c] of wins) {
        if (board[a] !== ' ' &&
            board[a] === board[b] &&
            board[b] === board[c]) {
            return board[a];
        }
    }

    if (!board.includes(' ')) return "Draw";

    return null;
}

function minimax(isMaximizing) {
    let result = checkWinner();

    if (result === 'X') return -1;
    if (result === 'O') return 1;
    if (result === 'Draw') return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {
            if (board[i] === ' ') {
                board[i] = 'O';
                let score = minimax(false);
                board[i] = ' ';
                bestScore = Math.max(score, bestScore);
            }
        }

        return bestScore;
    } else {
        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {
            if (board[i] === ' ') {
                board[i] = 'X';
                let score = minimax(true);
                board[i] = ' ';
                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;
    }
}

function computerMove() {
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
        if (board[i] === ' ') {
            board[i] = 'O';
            let score = minimax(false);
            board[i] = ' ';

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    if (bestMove !== -1) {
        board[bestMove] = 'O';
    }
}

function playerMove(position) {
    if (position < 0 || position > 8 || board[position] !== ' ') {
        console.log("Invalid move");
        return;
    }

    board[position] = 'X';

    let result = checkWinner();

    if (result) {
        printBoard();
        console.log(result === "Draw" ? "Game Draw" : result + " Wins");
        return;
    }

    computerMove();

    printBoard();

    result = checkWinner();

    if (result) {
        console.log(result === "Draw" ? "Game Draw" : result + " Wins");
    }
}

printBoard();

playerMove(0);
playerMove(4);
playerMove(8);
