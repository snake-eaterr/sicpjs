import { is_null, is_pair, pair, head, tail, append, filter } from "sicp";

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

function is_element_of_set(x, set) {
    return is_null(set)
        ? false
        : equal(x, head(set))
            ? true
            : is_element_of_set(x, tail(set));
}


function adjoin_set(x, set) {
    return pair(x, set);
}

function union_set(set1, set2) {
     return is_null(set1)
        ? set2
        : is_null(set2)
        ? set1
        : append(set1, set2);
}

function intersection_set(set1, set2) {
    return is_null(set1) || is_null(set2)
        ? null
        : is_element_of_set(head(set1), set2)
            ? pair(head(set1),
                intersection_set(tail(set1), filter(x => equal(x, head(set1)), set2)))
            : intersection_set(tail(set1), set2);
}