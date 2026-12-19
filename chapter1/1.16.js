function square(x) {
    return x * x;
}

function even(x) {
    return x % 2 === 0;
}

function expt(b, n) {
    function expt_iter(a, b, n) {
        console.log(a, b, n)


  
        return n === 0
        ? a
        : even(n)
        ? expt_iter(a, square(b), n / 2)
        : expt_iter(a * b, b, n - 1)
    }

    return expt_iter(1, b, n);
}

console.log(expt(2, 5));