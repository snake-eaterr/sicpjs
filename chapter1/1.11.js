function recursive_f(n) {
    
    return n < 3
        ? n
        : recursive_f(n - 1) +
        2 * recursive_f(n - 2) +
        3 * recursive_f(n - 3);

}

console.log("recursive_f ", recursive_f(25))


function iterative_f(n) {
    function iter_f(a, b, c, count) {
        console.count("recursive step")
        return count > n
        ? c
        : iter_f(
            b,
            c,
            c + 2 * b + 3 * a,
            count + 1
        );
    }


    return n < 3
    ? n
    : iter_f(0, 1, 2, 3);
}

console.log("iterative_f ", iterative_f(25));
