type AExpression =
	| {
			type: "call";
			x: number;
			y: AExpression;
	  }
	| {
			type: "value";
			value: number;
	  };

function call(x: number, y: AExpression): AExpression {
	return {
		type: "call",
		x,
		y,
	};
}

function value(n: number): AExpression {
	return {
		type: "value",
		value: n,
	};
}

function isValue(
	expression: AExpression,
): expression is Extract<AExpression, { type: "value" }> {
	return expression.type === "value";
}

function stepA(expression: AExpression): AExpression {
	if (isValue(expression)) {
		return expression;
	}

	const { x, y } = expression;

	/*
	 * The second argument must be reduced to a number before
	 * the current A call can use it.
	 */
	if (!isValue(y)) {
		return call(x, stepA(y));
	}

	const yValue = y.value;

	if (yValue === 0) {
		return value(0);
	}

	if (x === 0) {
		return value(2 * yValue);
	}

	if (yValue === 1) {
		return value(2);
	}

	/*
	 * A(x, y) becomes:
	 *
	 * A(x - 1, A(x, y - 1))
	 */
	return call(
		x - 1,
		call(x, value(yValue - 1)),
	);
}

function formatA(expression: AExpression): string {
	if (isValue(expression)) {
		return String(expression.value);
	}

	return `A(${expression.x}, ${formatA(expression.y)})`;
}

function traceA(x: number, y: number): number {
	let expression: AExpression = call(x, value(y));

	while (!isValue(expression)) {
		console.log(formatA(expression));
		expression = stepA(expression);
	}

	console.log(formatA(expression));

	return expression.value;
}

traceA(1, 4);