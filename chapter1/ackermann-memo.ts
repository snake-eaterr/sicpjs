function A(x: number, y: number): number {
	if (y === 0) {
		return 0;
	}

	if (x === 0) {
		return 2 * y;
	}

	if (y === 1) {
		return 2;
	}

	if (x === 1) {
		return 2 ** y;
	}

	return A(x - 1, A(x, y - 1));
}

console.log(A(2, 5));