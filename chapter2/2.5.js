import { math_log1p } from "sicp";
function square(x) {
    return x * x;
}

function expt(b, n) {

    return n === 0
        ? 1
        : n % 2 === 0
            ? square(expt(b, n / 2))
            : b * expt(b, n - 1);
}
function pair(a, b) {
    return expt(2, a) * expt(3, b);
}

function head(p) {
    return Math.log
}