function queens(boardSize) {
    const queenCols = k => {
        if (k === 0) {
            return [[]];
        }

        return queenCols(k - 1)
            .flatMap(restOfQueens => {
                
                const x = Array.from(
                    { length: boardSize },
                    (_, i) => [i + 1, ...restOfQueens]
                )
                showExpansion(x)
                return x;


            }
            )
            .filter(isSafe);
    };

    return queenCols(boardSize);
}

function showExpansion(boards) {
    if (boards.length === 0) return;

    const k = boards[0].length;
    const previousBoard = boards[0].slice(1);

    console.log(
        `k=${k}  ${JSON.stringify(previousBoard)} -> ` +
        boards.map(board => JSON.stringify(board)).join("  ")
    );
}

function isSafe(positions) {
    const newRow = positions[0];

    for (let i = 1; i < positions.length; i++) {
        const oldRow = positions[i];
        const columnDistance = i;
        const rowDistance = Math.abs(newRow - oldRow);

        if (
            rowDistance === 0 ||
            rowDistance === columnDistance
        ) {
            return false;
        }
    }

    return true;
}

queens(4)