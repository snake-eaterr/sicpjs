import { head, is_null, is_pair, pair, stringify, tail, list } from "sicp";





function tree_map(func, tree) {
    return is_null(tree)
    ? null
    : !is_pair(tree)
    ? func(tree)
    : pair(tree_map(func, head(tree)), tree_map(func, tail(tree)))

}

function square(x) {
    return x * x;
}
function square_tree(tree) {
    return tree_map(square, tree)
}

console.log(stringify(square_tree(list(1,
                 list(2, list(3, 4), 5), 
                 list(6, 7)))));