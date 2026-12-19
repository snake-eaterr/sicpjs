function square(x) {
    return x * x;
}

function is_even(x) {
    return x % 2 === 0;
}

function get_time() {
    return Date.now();
}


function smallest_divisor(n) {
    return find_divisor(n, 2);
}

function find_divisor(n, test_divisor) {
    return square(test_divisor) > n
           ? n
           : divides(test_divisor, n)
           ? test_divisor
           : find_divisor(n, test_divisor + 1);
}

function divides(a, b) {
    return b % a === 0;
}

function is_prime(n) {
    return n === smallest_divisor(n);
}


// Run is_prime(n) many times and return the
// average time for one test, in milliseconds.
function measure_prime(n, repetitions) {
    const start_time = get_time();

    for (let i = 0; i < repetitions; i = i + 1) {
        fast_is_prime(n, 100);
    }

    const elapsed_time = get_time() - start_time;

    return elapsed_time / repetitions;
}


function timed_prime_test(n, repetitions) {
    if (fast_is_prime(n, 100)) {
        const average_time = measure_prime(n, repetitions);

        console.log(
            n,
            "***",
            average_time,
            "ms"
        );

        return true;
    }

    return false;
}


function search_for_primes(start, end, repetitions) {
    let n = is_even(start)
            ? start + 1
            : start;

    for (; n < end; n = n + 2) {
        timed_prime_test(n, repetitions);
    }
}


// fermat's test
function fast_expt(base, exp) {
    return exp === 0
    ? 1
    : is_even(exp)
    ? square(fast_expt(base, exp / 2))
    : base * fast_expt(base, exp - 1);

}

function expmod(base, exp, m) {
    return fast_expt(base, exp) % m;
}

function fermat_test(n) {
    function try_it(a) {
        return expmod(a, n, n) === a;
    }
    return try_it(1 + Math.floor(Math.random() * (n - 1)));
}
function fast_is_prime(n, times) {
    return times === 0
           ? true
           : fermat_test(n)
           ? fast_is_prime(n, times - 1)
           : false;
}

search_for_primes(1000, 1100, 100000);
console.log(" \n ********* \n");

search_for_primes(10000, 10100, 100000);
console.log(" \n ********* \n");

search_for_primes(100000, 100100, 100000);
console.log(" \n ********* \n");

search_for_primes(1000000, 1000100, 100000);
console.log(" \n ********* \n");