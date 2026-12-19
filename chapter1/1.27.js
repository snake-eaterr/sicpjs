
function square(x) {
    return x * x;
}

function is_even(x) {
    return x % 2 === 0;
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

function expmod(base, exp, m) {
	return exp === 0
		? 1
		: is_even(exp)
			? square(expmod(base, exp / 2, m)) % m
			: (base * expmod(base, exp - 1, m)) % m;
}



function test_carmichael(n, a) {
	return a >= n
		? true
		: expmod(a, n, n) === a
			? test_carmichael(n, a + 1)
			: false;
}



function test_fools(n) {
	const fermat = test_carmichael(n, 1);
	const isPrime = is_prime(n);
	console.log({fermat, isPrime, fools: fermat && !isPrime});
}
test_fools(6601);