function cube(x) {
	return x * x * x;
}
function sum(term, a, next, b) {
	return a > b
		? 0
		: term(a) + sum(term, next(a), next, b);
}
function integral(f, a, b, dx) {
	function add_dx(x) {
		return x + dx;
	}
	return sum(f, a + dx / 2, add_dx, b) * dx;
}

function simpson_integral(f, a, b, n) {
	const h = (b - a) / n;

	function next(k) {
		return k + 1;
	}

	function coefficent(k) {
		return k === 0 || k === n
			? 1
			: k % 2 === 0
				? 2
				: 4;
	}

	function term(k) {
		return coefficent(k) * f(a + k * h);
	}
	return (h/3) * sum(term, 0, next, n)
}

console.log(integral(cube, 0, 1, 0.002));

console.log(simpson_integral(cube, 0, 1, 100))
console.log(simpson_integral(cube, 0, 1, 1000))