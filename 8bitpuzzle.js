
const start = [1, 2, 3, 4, 0, 6, 7, 5, 8];
const goal = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function heuristic(state) {
    let count = 0;

    for (let i = 0; i < 9; i++) {
        if (state[i] !== 0 && state[i] !== goal[i]) {
            count++;
        }
    }

    return count;
}

function getNeighbors(state) {
    const neighbors = [];
    const zero = state.indexOf(0);
    const row = Math.floor(zero / 3);
    const col = zero % 3;

    const moves = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
    ];

    for (let [dr, dc] of moves) {
        const r = row + dr;
        const c = col + dc;

        if (r >= 0 && r < 3 && c >= 0 && c < 3) {
            const newState = [...state];
            const index = r * 3 + c;

            [newState[zero], newState[index]] =
            [newState[index], newState[zero]];

            neighbors.push(newState);
        }
    }

    return neighbors;
}

function aStar(start) {
    let open = [{
        state: start,
        path: [start],
        g: 0,
        h: heuristic(start)
    }];

    let visited = new Set();

    while (open.length > 0) {
        open.sort((a, b) => (a.g + a.h) - (b.g + b.h));

        let current = open.shift();
        let key = current.state.join("");

        if (key === goal.join("")) {
            return current.path;
        }

        if (visited.has(key)) {
            continue;
        }

        visited.add(key);

        for (let neighbor of getNeighbors(current.state)) {
            let neighborKey = neighbor.join("");

            if (!visited.has(neighborKey)) {
                open.push({
                    state: neighbor,
                    path: [...current.path, neighbor],
                    g: current.g + 1,
                    h: heuristic(neighbor)
                });
            }
        }
    }

    return null;
}

function printSolution(solution) {
    if (!solution) {
        console.log("No solution found");
        return;
    }

    console.log("Total moves:", solution.length - 1);

    solution.forEach((state, index) => {
        console.log("Step", index);

        for (let i = 0; i < 9; i += 3) {
            console.log(state.slice(i, i + 3).join(" "));
        }

        console.log("");
    });
}

const solution = aStar(start);
printSolution(solution);
