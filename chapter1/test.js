function n_choose_k(n, k) {
    return factorial(n) / (factorial(k) * factorial(n - k))
}

function factorial(n) {
    return n === 1 || n === 0
    ? 1
    : n * factorial(n - 1);
}


console.log(n_choose_k(5, 4))

function choose(n, k) {
	if (!Number.isSafeInteger(n) || !Number.isSafeInteger(k)) {
		throw new TypeError("n and k must be safe integers");
	}

	if (n < 0) {
		throw new RangeError("n must be non-negative");
	}

	if (k < 0 || k > n) {
		return 0n;
	}

	// n choose k equals n choose (n - k).
	// Using the smaller one means fewer multiplications.
	k = Math.min(k, n - k);

	let result = 1n;

	for (let i = 1; i <= k; i++) {
		result =
			(result * BigInt(n - k + i)) /
			BigInt(i);
	}

	return result;
}

function logChooseTable(nFrom, nTo, kFrom, kTo) {
	if (
		!Number.isSafeInteger(nFrom) ||
		!Number.isSafeInteger(nTo) ||
		!Number.isSafeInteger(kFrom) ||
		!Number.isSafeInteger(kTo)
	) {
		throw new TypeError("All range values must be safe integers");
	}

	if (nFrom > nTo || kFrom > kTo) {
		throw new RangeError(
			"The 'from' values must not be greater than the 'to' values",
		);
	}

	const rows = [];

	for (let n = nFrom; n <= nTo; n++) {
		const row = { n };

		for (let k = kFrom; k <= kTo; k++) {
			// Convert BigInt to a string so console.table displays it cleanly.
			row[`k=${k}`] = choose(n, k).toString();
		}

		rows.push(row);
	}

	console.table(rows);
}

// n moves from 0 through 10.
// k moves from 0 through 5.
logChooseTable(0, 4, 0, 4);