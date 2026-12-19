function compose(f, g) {
    return x => f(g(x));
}

function repeated(f, n) {
    return n === 1
    ? f
    : compose(f, repeated(f, n - 1));
}
function square(x) {
    return x * x;
}

console.log(repeated(square, 2)(5))

const dx = 0.00001;
function smooth(f) {
    return x => (f(x - dx) + f(x) + f(x + dx)) / 3;
}

function n_fold_smooth(f, n) {
    return repeated(smooth, n)(f)
}

