function product(term, a, next, b) {
	return a > b
		? 1
		: term(a) * product(term, next(a), next, b);
}

function factorial(n) {
	function term(x) {
		return x;
	}
	function inc(x) {
		return x + 1;
	}
	return product(term, 1, inc, n)
}


console.log(factorial(5))

function pi_product(a, b) {
	function term(x) {
		return x;
	}

	function next(x) {
		return x + 2;
	}

	const end = next(b);
	return product(term, 2, next, end) / product(term, 3, next, end);
}

console.log(pi_product(1, 80))