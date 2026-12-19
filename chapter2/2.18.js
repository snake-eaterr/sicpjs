import { list, is_null, tail, head, display_list, pair } from "sicp";

function last_pair(l) {
    return is_null(tail(l))
        ? list(head(l))
        : last_pair(tail(l));
}
function append(list1, list2) {
    return is_null(list1)
        ? list2
        : pair(head(list1), append(tail(list1), list2));
}

function reverse(items) {
    function iter(items, result) {
        return is_null(items)
            ? result
            : iter(
                tail(items),
                pair(head(items), result)
            );
    }

    return iter(items, null);
}
console.log(list(23, 72, 149, 34))
console.log((reverse(list(23, 72, 149, 34))))