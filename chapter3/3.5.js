// A very simple rand_update function computes a number
// from 0 (inclusive) to 200560490131 (a large prime)
// from a value x by multiplying it with a constant a,
// adding a constant b, and then taking the remainder
// of dividing it by the large prime. We used it here 
// for illustration only, and do not claim any 

import { math_sqrt, math_random, math_pow } from "sicp";

function random_in_range(min, max) {
    return min + Math.random() * (max - min);
}


// statistical properties.
const m = 200560490131;
const a = 1103515245;
const b = 12345;

function rand_update(x) {
    return (a * x + b) % m;
}
const random_init = 123456789;
function make_rand() {
    let x = random_init;
    return () => {
        x = rand_update(x);
        return x;
    };
}
const rand = make_rand();
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
function estimate_pi(trials) {
    return math_sqrt(6 / monte_carlo(trials, dirichlet_test));
}

function dirichlet_test() {
    return gcd(rand(), rand()) === 1;
}

function monte_carlo(trials, experiment) {
    let trials_passed = 0;
    for (let i = 0; i < trials; i++) {
        if (experiment()) {
            trials_passed = trials_passed + 1;
        }
    }
    return trials_passed / trials

}

console.log(estimate_pi(10000));


function estimate_integral(p, x1, x2, y1, y2, trials) {
    function experiment() {
        const x = random_in_range(x1, x2);
        const y = random_in_range(y1, y2);
        return p(x, y);
    }
    const fraction = monte_carlo(trials, experiment);

    return fraction * ((x2 - x1) * (y2 - y1))
}

console.log(estimate_integral((x, y) => math_pow(x, 2) + math_pow(y, 2) <= 1, -8, 8, -8, 8, 1000000));