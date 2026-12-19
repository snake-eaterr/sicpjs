import { accumulate, is_pair, list, map } from "sicp";

function count_leaves(t) {
    return accumulate(
        (x, y) => x + y,
        0,
         map(
            x => is_pair(x)
            ? count_leaves(x)
            : 1,
            t
        ),
    );
}

console.log(count_leaves(list(list(list(1, 2), 3, 4),
list(list(1, 2), 3, 4))
))
