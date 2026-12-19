function double(x) {
    return 2 * x;
}

function halve(x) {
    return x / 2;
}

function even(x) {
    return x % 2 === 0;
}

function times(a, b) {
    console.log(a, b)
    return b === 0
    ? 0
    : even(b)
    ? double(times(a, halve(b)))
    : a + double(times(a, halve(b - 1)));
}

console.log(times(3, 1000));