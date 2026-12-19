import { accumulate, append, display_list, head, is_null, list, map, pair, remove, tail } from "sicp";


function make_pair_sum(pair) {
    return list(head(pair), head(tail(pair)),
        head(pair) + head(tail(pair)));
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
            : find_divisor(n, test_divisor + 1);
}
function divides(a, b) {
    return b % a === 0;
}
function is_prime(n) {
    return n === smallest_divisor(n);
}
function is_prime_sum(pair) {
    return is_prime(head(pair) + head(tail(pair)));
}
function flatmap(f, seq) {
    return accumulate(append, null, map(f, seq));
}
function enumerate_interval(low, high) {
    return low > high
        ? null
        : pair(low,
            enumerate_interval(low + 1, high));
}
function unique_triples(n) {
    return flatmap(
        i =>
            flatmap(
                j =>
                    map(
                        k => 
                            list(i, j, k),
                        enumerate_interval(1, j - 1),
                    ),
                enumerate_interval(1, i - 1)
            ),
        enumerate_interval(1, n)
    )
}

function is_s_sum(x, s) {
    return head(x) + head(tail(x)) + head(tail(tail(x))) === s;
}

function ordered_triples(n, s) {
    return filter(x => is_s_sum(x, s),
                unique_triples(n));
}

console.log(display_list(unique_triples(9)))