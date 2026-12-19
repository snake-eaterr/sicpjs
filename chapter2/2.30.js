function square_tree(tree) {
    return is_null(tree)
        ? null
        : !is_pair(tree)
            ? tree * tree
            : pair(scale_tree(head(tree)),
                scale_tree(tail(tree)));
}