import { is_null, is_pair, pair, head, tail, display_list, list, append } from "sicp";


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
const tree1 = list(
    7,
    list(
        3,
        list(1, null, null),
        list(5, null, null)
    ),
    list(
        9,
        null,
        list(11, null, null)
    )
);

const tree2 = list(
    3,
    list(1, null, null),
    list(
        7,
        list(5, null, null),
        list(
            9,
            null,
            list(11, null, null)
        )
    )
);

const tree3 = list(
    5,
    list(
        3,
        list(1, null, null),
        null
    ),
    list(
        9,
        list(7, null, null),
        list(11, null, null)
    )
)
console.log(display_list(tree_to_list_2(tree1)))
console.log(display_list(tree_to_list_2(tree2)))
console.log(display_list(tree_to_list_2(tree3)))


function list_to_tree(elements) {
    return head(partial_tree(elements, length(elements)));
}
function partial_tree(elts, n) {
    if (n === 0) {
        return pair(null, elts);
    } else {
        const left_size = math_floor((n - 1) / 2);
        const left_result = partial_tree(elts, left_size);
        const left_tree = head(left_result);
        const non_left_elts = tail(left_result);
        const right_size = n - (left_size + 1);
        const this_entry = head(non_left_elts);
        const right_result = partial_tree(tail(non_left_elts),
            right_size);
        const right_tree = head(right_result);
        const remaining_elts = tail(right_result);
        return pair(make_tree(this_entry,
            left_tree,
            right_tree),
            remaining_elts);
    }
}
/* 
list(1, 3, 5, 7, 9, 11)


*/
function is_element_of_set(x, set) {
    return is_null(set)
        ? false
        : x === entry(set)
            ? true
            : x < entry(set)
                ? is_element_of_set(x, left_branch(set))
                : // x > entry(set)
                is_element_of_set(x, right_branch(set));
}

function intersection_set(set1, set2) {
    if (is_null(set1) || is_null(set2)) {
        return null;
    }

    return is_element_of_set(entry(set1), set2)
    ?


}