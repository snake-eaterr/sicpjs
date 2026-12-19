function double(x) {
    return 2 * x;
}

function halve(x) {
    return x / 2;
}

function even(x) {
    return x % 2 === 0;
}

function times_iter(n, a, b) {
    return b === 0
    ? n
    : even(b)
    ? times_iter(n, double(a), halve(b))
    : times_iter(n + a, a, b - 1); 
}

console.log(times_iter(0, 4, 30))