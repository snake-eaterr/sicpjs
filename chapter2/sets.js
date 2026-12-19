import { is_null, is_pair, pair, head, tail, display_list } from "sicp";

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

function intersection_set(set1, set2) {
    return is_null(set1) || is_null(set2)
        ? null
        : is_element_of_set(head(set1), set2)
            ? pair(head(set1),
                intersection_set(tail(set1), set2))
            : intersection_set(tail(set1), set2);
}


function adjoin_set(x, set) {
    return is_element_of_set(x, set)
        ? set
        : pair(x, set);
}

function union_set(set1, set2) {
    return is_null(set1)
        ? set2
        : is_null(set2)
            ? set1
            : is_element_of_set(head(set1), set2)
                ? union_set(tail(set1), set2)
                : pair(head(set1), union_set(tail(set1), set2))
}

function adjoin_set(x, set) {

    return is_null(set)
        ? pair(x, null)
        : x === head(set)
            ? set
            : x < head(set)
                ? pair(x, set)
                : pair(head(set), adjoin_set(x, tail(set)))

}

function intersection_set(set1, set2) {
    if (is_null(set1) || is_null(set2)) {
        return null;
    } else {
        const x1 = head(set1);
        const x2 = head(set2);
        return x1 === x2
            ? pair(x1, intersection_set(tail(set1),
                tail(set2)))
            : x1 < x2
                ? intersection_set(tail(set1), set2)
                : // x1 > x2
                intersection_set(set1,
                    tail(set2));
    }
}
/* 
list(1, 2, 3)
list(2, 3, 4)

*/

function union_set(set1, set2) {
    if (is_null(set1)) {
        return set2;
    }
    if (is_null(set2)) {
        return set1;
    }

    const x1 = head(set1);
    const x2 = head(set2);
    return x1 === x2
        ? pair(x1, union_set(tail(set1),
            tail(set2)))
        : x1 < x2
            ? pair(x1, union_set(tail(set1),
                set2))
            : // x1 > x2
            pair(x2, union_set(set1,
                tail(set2)))

}




/* 

list(3, null, null)
list(1, null, null)
null, pair(1, null)

append(pair(3, null), pair(3, pair(1, null)))
*/

function entry(tree) {
    return head(tree);
}
function left_branch(tree) {
    return head(tail(tree));
}
function right_branch(tree) {
    return head(tail(tail(tree)));
}
function make_tree(entry, left, right) {
    return list(entry, left, right);
}
function tree_to_list_1(tree) {
    return is_null(tree)
        ? null
        : append(tree_to_list_1(left_branch(tree)),
            pair(entry(tree),
                tree_to_list_1(right_branch(tree))));
}

function tree_to_list_2(tree) {
    function copy_to_list(tree, result_list) {
        return is_null(tree)
            ? result_list
            : copy_to_list(
                left_branch(tree),
                pair(
                    entry(tree),
                    copy_to_list(right_branch(tree), result_list)
                )
            );
    }
    return copy_to_list(tree, null);
}
console.log(display_list(tree_to_list_1(
    list(
        7,
        list(3, list(1, null, null),
            list(5, null, null)
        ),
        list(
            9,
            null,
            list(11, null, null)
        )
    )
)))

/* 
(1, (3, null, null), null)
x = (3, null, null)
copy_to_list((3, null, null), pair(1, null))
copy_to_list(null, pair(3, pair(1, null)))

*/