function adjoin_position(new_row, k, rest_of_queens) {
    return pair(new_row, rest_of_queens);
}

function is_safe(k, positions) {
    const new_row = head(positions);

    function check(rest, column_distance) {
        if (is_null(rest)) {
            return true;
        }

        const old_row = head(rest);

        const row_distance = Math.abs(new_row - old_row);

        return row_distance !== 0
            && row_distance !== column_distance
            && check(tail(rest), column_distance + 1);
    }

    return check(tail(positions), 1);
}

const empty_board = null;

function queens(board_size) {
    function queen_cols(k) {
        return k === 0
            ? list(empty_board)
            : filter(
                positions => is_safe(k, positions),
                flatmap(
                    rest_of_queens =>
                        map(
                            new_row =>
                                adjoin_position(
                                    new_row,
                                    k,
                                    rest_of_queens
                                ),
                            enumerate_interval(1, board_size)
                        ),
                    queen_cols(k - 1)
                )
            );
    }

    return queen_cols(board_size);
}

flatmap(new_row =>
    map(rest_of_queens =>
        adjoin_position(new_row, k,
            rest_of_queens),
        queen_cols(k - 1)),
    enumerate_interval(1, board_size));

/* 
[]

*/