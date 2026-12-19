const { is_null, is_pair, pair, head, tail } = require("sicp");

function equal(list1, list2) {
    if (is_null(list1) && is_null(list2)) {
        return true;
    }
    if (is_null(list1) || is_null(list2)) {
        return false;
    }

    if (is_pair(list1) && is_pair(list2)) {
        return equal(head(list1), head(list2)) && equal(tail(list1), tail(list2))
    }
    if (!is_pair(list1) && !is_pair(list2)) {
        return list1 === list2;
    }

    return false;
}