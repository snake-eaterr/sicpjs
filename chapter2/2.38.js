function fold_left(op, initial, sequence) {
    function iter(result, rest) {
        return is_null(rest)
            ? result
            : iter(op(result, head(rest)),
                tail(rest));
    }
    return iter(initial, sequence);
}
/* 
[1, [2, [3, null]]]
op(null, 1), [2, [3, null]]
op(op(null, 1), 2) [3, null]
op(op(op(initial, 1), 2), 3)
op(2pair(1, null)
op(1, op(2, op(3, intial)))
[[null, 3], 2]
[[[null, [1, null]], [2, null]], [3, null]]
*/

1 / 2/3

3 / 1/2