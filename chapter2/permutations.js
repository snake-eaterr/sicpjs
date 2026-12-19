import { accumulate, append, display_list, is_null, list, map, pair, remove } from "sicp";

function flatmap(f, seq) {
    return accumulate(append, null, map(f, seq));
}
function permutations(s) {
    return is_null(s)             // empty set?
        ? list(null)           // sequence containing empty set
        : flatmap(x =>
            map(p =>
                pair(x, p),
                permutations(remove(x, s))),
            s);
}
[3, null]
console.log(display_list(permutations(list(1, 2, 3))));