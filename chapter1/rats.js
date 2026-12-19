function numer(x) {
    return head(x);
}
function denom(x) {
    return tail(x);
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
function make_rat(n, d) {
    const g = gcd(n, d);
    const num = n < 0 && d < 0
    return pair(n / g, d / g);
}

make_rat(4, 6);