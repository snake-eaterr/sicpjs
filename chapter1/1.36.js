function average(x, y) {
    return (x + y) / 2;
}

function abs(x) {
	return x >= 0 ? x : - x;
}
const tolerance = 0.00001;
function fixed_point(f, first_guess) {
	function close_enough(x, y) {
		return abs(x - y) < tolerance;
	}
	function try_with(guess) {
		const next = f(guess);
        console.log({guess, next})
		return close_enough(guess, next)
			? next
			: try_with(next);
	}
	return try_with(first_guess);
}


console.log("answer: ", fixed_point(x => Math.log(1000) / Math.log(x), 2));
console.log("-----------------")
console.log("answer: ", fixed_point(x => average(x, Math.log(1000) / Math.log(x)) , 2));