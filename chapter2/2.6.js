const zero = f => x => x;
function add_1(n) {
    return f => x => f(n(f)(x));
}

console.log(add_1(zero)(Math.log)(2))

const one = f => x => f(x);
const two = f => x => f(f(x));

function plus(a, b) {
    return f => x => a(f(b(f)))(x)
}

plus(one, two)