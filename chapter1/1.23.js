function square(x) {
    return x * x;
}

function is_even(x) {
    return x % 2 === 0;
}

function get_time() {
    return Date.now();
}

function next(x) {
    return x === 2
    ? 3
    : x + 2;
}


function smallest_divisor(n) {
    return find_divisor(n, 2);
}

function find_divisor(n, test_divisor) {
    return square(test_divisor) > n
           ? n
           : divides(test_divisor, n)
           ? test_divisor
           : find_divisor(n, next(test_divisor));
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
        is_prime(n);
    }

    const elapsed_time = get_time() - start_time;

    return elapsed_time / repetitions;
}


function timed_prime_test(n, repetitions) {
    if (is_prime(n)) {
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


search_for_primes(1000, 1100, 100000);
console.log(" \n ********* \n");

search_for_primes(10000, 10100, 100000);
console.log(" \n ********* \n");

search_for_primes(100000, 100100, 100000);
console.log(" \n ********* \n");

search_for_primes(1000000, 1000100, 100000);
console.log(" \n ********* \n");