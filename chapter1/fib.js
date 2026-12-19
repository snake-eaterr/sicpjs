function fib(n) {
	const res = n === 0
		? 0
		: n === 1
			? 1
			: fib(n - 1) + fib(n - 2);
	console.log(res);
	return res;
}

console.log(fib(6)); 