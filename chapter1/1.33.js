function filtered_accumulate(filter, combiner, null_value, term, a, next, b) {
    return a > b
        ? null_value
        : filter(a)
            ? combiner(term(a), filtered_accumulate(filter, combiner, null_value, term, next(a), next, b))
            : combiner(null_value, filtered_accumulate(filter, combiner, null_value, term, next(a), next, b));
}


function square(x) {
    return x * x;
}
function smallest_divisor(n) {
    return find_divisor(n, 2);
}

function find_divisor(n, test_divisor) {
    return square(test_divisor) > n
        ? n
        : divides(test_divisor, n)
            ? test_divisor
            : find_divisor(n, test_divisor === 2 ? 3 : test_divisor + 2);
}

function divides(a, b) {
    return b % a === 0;
}

function is_prime(n) {
    return n === smallest_divisor(n);
}

function sum_square_primes(a, b) {

    function filter(x) {
        return is_prime(x);
    }

    function combiner(x, y) {
        return x + y;
    }
    function next(x) {
        return x + 1;
    }
    return filtered_accumulate(filter, combiner, 0, square, a, next, b);
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
function b_function(n) {
    function is_coprime_to_n(x) {
        return gcd(n, x) === 1;
    }
    function term(x) {
        return x;
    }
    function combiner(x, y) {
        return x * y;
    }
    return filtered_accumulate(is_coprime_to_n, combiner, 1, term, 1, next, n);
}



