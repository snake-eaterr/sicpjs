import { accumulate, display_list, head, list, map, tail, pair, is_null } from "sicp";

function accumulate_n(op, init, seqs) {
    return is_null(head(seqs))
        ? null
        : pair(accumulate(op, init, map(x => head(x), seqs)),
            accumulate_n(op, init, map(x => tail(x), seqs)));
}
function dot_product(v, w) {
    return accumulate(plus, 0,
        accumulate_n(times, 1, list(v, w)));
}

function matrix_times_vector(m, v) {
    return map(
        x => dot_product(x, v),
        m
    );
}

function transpose(mat) {
    return accumulate_n(pair, null, mat);
}

function matrix_times_matrix(n, m) {
    const cols = transpose(n);
    return map(x => dot_product(head(cols)), m);
}


const x = list(list(1, 2, 3), list(4, 5, 6));
console.log(display_list(transpose(x)));