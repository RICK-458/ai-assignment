
function printBoard(board, n) {
    for (let i = 0; i < n; i++) {
        console.log(board[i].join(" "));
    }
    console.log("");
}

function isSafe(board, row, col, n) {
    for (let i = 0; i < row; i++) {
        if (board[i][col] === 1) {
            return false;
        }
    }

    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] === 1) {
            return false;
        }
    }

    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
        if (board[i][j] === 1) {
            return false;
        }
    }

    return true;
}

function solveNQueens(board, row, n) {
    if (row === n) {
        printBoard(board, n);
        return true;
    }

    let found = false;

    for (let col = 0; col < n; col++) {
        if (isSafe(board, row, col, n)) {
            board[row][col] = 1;

            if (solveNQueens(board, row + 1, n)) {
                found = true;
            }

            board[row][col] = 0;
        }
    }

    return found;
}

function nQueens(n) {
    let board = Array.from(
        { length: n },
        () => Array(n).fill(0)
    );

    if (!solveNQueens(board, 0, n)) {
        console.log("No solution exists");
    }
}

let n = 4;
nQueens(n);
