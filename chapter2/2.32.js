import { append, display_list, head, is_null, list, pair, stringify, tail } from "sicp";

function map(fun, items) {
    return is_null(items)
           ? null
           : pair(fun(head(items)), 
                  map(fun, tail(items)));
}
function subsets(s) {
    if (is_null(s)) {
        return list(null);
    } else {
        const rest = subsets(tail(s));

        return append(rest, map(x => pair(head(s), x), rest));


    }
}

/* 
[1, [2, [3, null]]]
[2, [3, null]]
[3, null]
[null, null]
[]




*/
const x = list(list(1, 2), 5, list(3, 4))

 console.log(display_list(subsets(list(1, 2, 3))))
 /* subsets(list(1, 2, 3)) */