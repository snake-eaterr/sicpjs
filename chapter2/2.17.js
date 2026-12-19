import { list, is_null, tail, head, display_list } from "sicp";

function length(items) {
    function length_iter(a, count) {
        return is_null(a)
            ? count
            : length_iter(tail(a), count + 1);
    }
    return length_iter(items, 0);
}

function list_ref(items, n) {
    return n === 0
        ? head(items)
        : list_ref(tail(items), n - 1);
}

function last_pair(l) {
    return is_null(tail(l))
    ? list(head(l))
    : last_pair(tail(l));
}

console.log(display_list(last_pair(list(23, 72, 149, 34))))