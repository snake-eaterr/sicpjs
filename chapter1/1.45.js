function average(x, y) {
    return (x + y) / 2;
}
function average_damp(f) {
    return x => average(x, f(x));
}
function abs(x) {
    return x >= 0 ? x : - x;
}

function compose(f, g) {
    return x => f(g(x));
}

function repeated(f, n) {
    return n === 1
    ? f
    : compose(f, repeated(f, n - 1));
}

const tolerance = 0.00001;
function fixed_point(f, first_guess) {
    function close_enough(x, y) {
        return abs(x - y) < tolerance;
    }
    function try_with(guess) {
        const next = f(guess);
        return close_enough(guess, next)
               ? next
               : try_with(next);
    }
    return try_with(first_guess);
}

function square(x) {
    return x * x;
}
function cube(x) {
    return square(x) * x;
}


function fast_expt(b, n) {
    return n === 0
    ? 1
    : n % 2 === 0
    ? square(fast_expt(b, n / 2))
    : b * fast_expt(b, n - 1);
}

function n_root(x, n) {
  
    return fixed_point(
        repeated(average_damp, 5)(y => x / fast_expt(y, n - 1)),
        1
    );
} 

console.log(n_root(6, 32));