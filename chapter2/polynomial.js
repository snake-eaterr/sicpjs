
import {
	is_null,
	tail,
	head,
	pair,
	is_number,
	list,
	is_undefined,
	set_tail,
	equal,
	map,
	is_pair,
	apply_in_underlying_javascript,
	is_string,
	error,
	length,
	display_list,
	math_pow,
	math_max
} from "sicp";

function apply_generic(op, args) {
	const type_tags = map(type_tag, args);
	const fun = get(op, type_tags);
	return !is_undefined(fun)
		? apply_in_underlying_javascript(fun, map(contents, args))
		: error(list(op, type_tags),
			"no method for these types -- apply_generic");
}

function add(x, y) {
	return apply_generic("add", list(x, y));
}

function sub(x, y) {
	return apply_generic("sub", list(x, y));
}

function mul(x, y) {
	return apply_generic("mul", list(x, y));
}

function div(x, y) {
	return apply_generic("div", list(x, y));
}

function negate(x) {
	return apply_generic("negate", list(x));
}

function is_equal_to_zero(x) {
	return apply_generic("is_equal_to_zero", list(x));
}

function first_term(x) {
	return apply_generic("first_term", list(x));
}

function rest_terms(x) {
	return apply_generic("rest_terms", list(x));
}

function print(x) {
	return apply_generic("print", list(x));
}

function adjoin_term(term, termlist) {
	return get("adjoin_term", type_tag(termlist))(
		term, contents(termlist)
	);
}

function greatest_common_divisor(x, y) {
	return apply_generic("greatest_common_divisor", list(x, y));
}



function is_empty_termlist(x) {
	return apply_generic("is_empty_termlist", list(x));
}

function empty_termlist_like(termlist) {
	return get("empty_termlist", type_tag(termlist))();
}

// Operation table

function assoc(key, records) {
	return is_null(records)
		? undefined
		: equal(key, head(head(records)))
			? head(records)
			: assoc(key, tail(records));
}

function make_table() {
	const local_table = list("*table*");

	function lookup(key_1, key_2) {
		const subtable = assoc(key_1, tail(local_table));
		if (is_undefined(subtable)) {
			return undefined;
		} else {
			const record = assoc(key_2, tail(subtable));
			return is_undefined(record)
				? undefined
				: tail(record);
		}
	}

	function insert(key_1, key_2, value) {
		const subtable = assoc(key_1, tail(local_table));
		if (is_undefined(subtable)) {
			set_tail(local_table,
				pair(list(key_1, pair(key_2, value)),
					tail(local_table)));
		} else {
			const record = assoc(key_2, tail(subtable));
			if (is_undefined(record)) {
				set_tail(subtable,
					pair(pair(key_2, value),
						tail(subtable)));
			} else {
				set_tail(record, value);
			}
		}
	}

	function dispatch(m) {
		return m === "lookup"
			? lookup
			: m === "insert"
				? insert
				: error(m, "unknown operation -- table");
	}

	return dispatch;
}



const operation_table = make_table();
const get = operation_table("lookup");
const put = operation_table("insert");

// Tagged data

function attach_tag(type_tag, contents) {
	return is_number(contents)
		? contents
		: pair(type_tag, contents);
}

function type_tag(datum) {
	return is_number(datum)
		? "javascript_number"
		: is_pair(datum)
			? head(datum)
			: error(datum, "bad tagged datum -- type_tag");
}

function contents(datum) {
	return is_number(datum)
		? datum
		: is_pair(datum)
			? tail(datum)
			: error(datum, "bad tagged datum -- contents");
}

// JavaScript number package

function install_javascript_number_package() {
	function tag(x) {
		return attach_tag("javascript_number", x);
	}
	function gcd_number(a, b) {
		return b === 0 ? a : gcd_number(b, a % b);
	}

	put("add", list("javascript_number", "javascript_number"),
		(x, y) => tag(x + y));

	put("sub", list("javascript_number", "javascript_number"),
		(x, y) => tag(x - y));

	put("mul", list("javascript_number", "javascript_number"),
		(x, y) => tag(x * y));

	put("div", list("javascript_number", "javascript_number"),
		(x, y) => tag(x / y));

	put("make", "javascript_number",
		x => tag(x));

	put("negate", list("javascript_number"),
		x => tag(-x));

	put("is_equal_to_zero", list("javascript_number"),
		x => x === 0);
	put("print", list("javascript_number"),
		x => String(x));

	put("greatest_common_divisor", list("javascript_number", "javascript_number"), (a, b) => tag(gcd_number(a, b)))


	return "done";
}

install_javascript_number_package();

function make_javascript_number(n) {
	return get("make", "javascript_number")(n);
}






function install_rational_package() {
	// internal functions
	function numer(x) {
		return head(x);
	}
	function denom(x) {
		return tail(x);
	}
	function make_rat(n, d) {
		const g = gcd(n, d);

		return pair(div(n, g), div(d, g));
	}
	function add_rat(x, y) {
		return make_rat(add(mul(numer(x), denom(y)), mul(numer(y), denom(x))),
			mul(denom(x), denom(y)));
	}
	function sub_rat(x, y) {
		return make_rat(sub(mul(numer(x), denom(y)), mul(numer(y), denom(x))),
			mul(denom(x), denom(y)));
	}
	function mul_rat(x, y) {
		return make_rat(mul(numer(x), numer(y)),
			mul(denom(x), denom(y)));
	}
	function div_rat(x, y) {
		return make_rat(mul(numer(x), denom(y)),
			mul(denom(x), numer(y)));
	}

	// interface to rest of the system
	function tag(x) {
		return attach_tag("rational", x);
	}
	put("add", list("rational", "rational"),
		(x, y) => tag(add_rat(x, y)));
	put("sub", list("rational", "rational"),
		(x, y) => tag(sub_rat(x, y)));
	put("mul", list("rational", "rational"),
		(x, y) => tag(mul_rat(x, y)));
	put("div", list("rational", "rational"),
		(x, y) => tag(div_rat(x, y)));
	put("make", "rational",
		(n, d) => tag(make_rat(n, d)));
	put("print", list("rational"),
		x => "(" + print(numer(x)) + ")/(" + print(denom(x)) + ")");
	return "done";
}

function make_rational(n, d) {
	return get("make", "rational")(n, d);
}

install_rational_package();

// Variables

function is_variable(x) {
	return is_string(x);
}

function is_same_variable(v1, v2) {
	return is_variable(v1) &&
		is_variable(v2) && v1 === v2;
}

// Terms

function make_term(order, coeff) {
	return list(order, coeff);
}

function order(term) {
	return head(term);
}

function coeff(term) {
	return head(tail(term));
}

// Sparse terms package

function install_sparse_terms_package() {
	const term_list_tag = "sparse";

	function tag(x) {
		return attach_tag(term_list_tag, x);
	}

	function sparse_first_term(terms_list) {
		return head(terms_list);
	}

	function sparse_rest_terms(term_list) {
		return tail(term_list);
	}

	function sparse_adjoin_term(term, term_list) {
		return is_equal_to_zero(coeff(term))
			? term_list
			: pair(term, term_list);
	}

	function normalize_sparse_terms(ts) {
		return is_null(ts)
			? null
			: sparse_adjoin_term(
				head(ts),
				normalize_sparse_terms(tail(ts))
			);
	}

	put("first_term", list(term_list_tag),
		x => sparse_first_term(x));

	put("rest_terms", list(term_list_tag),
		x => tag(sparse_rest_terms(x)));

	put("adjoin_term", term_list_tag,
		(x, term_list) =>
			tag(sparse_adjoin_term(x, term_list)));

	put("make", term_list_tag,
		x => tag(normalize_sparse_terms(x)));

	put("empty_termlist", term_list_tag,
		() => tag(null));

	put("is_empty_termlist", list(term_list_tag),
		x => is_null(x));
}

install_sparse_terms_package();

function make_sparse_termlist(terms) {
	return get("make", "sparse")(terms);
}

// Dense terms package

function install_dense_terms_package() {
	const term_list_tag = "dense";

	function tag(x) {
		return attach_tag(term_list_tag, x);
	}

	function insert_at_order(term, termlist) {
		if (is_equal_to_zero(coeff(term))) {
			return termlist;
		}

		return order(term) - (length(termlist) - 1) !== 1
			? insert_at_order(
				term,
				pair(
					sub(coeff(term), coeff(term)),
					termlist
				)
			)
			: pair(coeff(term), termlist);
	}

	function make_dense_term_list(termlist) {
		// Input: list of (order, coefficient) terms

		if (is_null(termlist)) {
			return null;
		}

		const next_element =
			make_dense_term_list(tail(termlist));

		return insert_at_order(
			head(termlist),
			next_element
		);
	}

	function dense_first_term(terms_list) {
		return make_term(
			length(terms_list) - 1,
			head(terms_list)
		);
	}

	function dense_rest_terms(term_list) {
		function skip_leading_zeros(ts) {
			return is_null(ts)
				? null
				: is_equal_to_zero(head(ts))
					? skip_leading_zeros(tail(ts))
					: ts;
		}

		return skip_leading_zeros(tail(term_list));
	}

	function dense_adjoin_term(term, termlist) {
		return insert_at_order(term, termlist);
	}

	put("first_term", list(term_list_tag),
		x => dense_first_term(x));

	put("rest_terms", list(term_list_tag),
		x => tag(dense_rest_terms(x)));

	put("adjoin_term", term_list_tag,
		(x, term_list) =>
			tag(dense_adjoin_term(x, term_list)));

	put("make", term_list_tag,
		x => tag(make_dense_term_list(x)));

	put("empty_termlist", term_list_tag,
		() => tag(null));

	put("is_empty_termlist", list(term_list_tag),
		x => is_null(x));
}

install_dense_terms_package();

function make_dense_termlist(terms) {
	return get("make", "dense")(terms);
}



// Polynomial package

function install_polynomial_package() {

	// Representation of polynomials





	function print_poly(p) {
		const v = variable(p);

		function print_terms(ts) {
			if (is_empty_termlist(ts)) {
				return "";
			}

			const t = first_term(ts);
			const c = coeff(t);
			const n = order(t);

			const power = n === 0
				? ""
				: n === 1
					? v
					: v + "^" + n;

			const coefficient = print(c);

			const current = n === 0
				? is_number(c)
					? coefficient
					: "(" + coefficient + ")"
				: is_number(c) && c === 1
					? power
					: is_number(c) && c === -1
						? "-" + power
						: is_number(c)
							? coefficient + power
							: "(" + coefficient + ")" + power;

			const rest = print_terms(rest_terms(ts));

			if (rest === "") {
				return current;
			}

			return rest[0] === "-"
				? current + " - " + rest.slice(1)
				: current + " + " + rest;
		}

		const result = print_terms(term_list(p));
		return result === "" ? "0" : result;
	}

	put("print", list("polynomial"), print_poly);

	function normalize_poly(p) {
		if (is_poly_equal_to_zero(p)) {
			return p;
		}
		const ts = term_list(p);

		const rest = normalize_poly(make_poly(variable(p), rest_terms(ts)));
		const curr = first_term(ts);
		const co = coeff(curr);
		const or = order(curr);

		if (type_tag(co) !== "polynomial") {
			return add_poly(make_poly(variable(p), adjoin_term(curr, empty_termlist_like(ts))), rest);
		}
		const inner = normalize_poly(contents(co));


		const multiplier = make_poly(variable(p), adjoin_term(make_term(or, make_javascript_number(1)), empty_termlist_like(ts)));
		const new_p = mul_poly(multiplier, inner);





		return add_poly(new_p, rest)
	}

	function make_poly(variable, term_list) {
		return pair(variable, term_list);
	}

	function variable(p) {
		return head(p);
	}

	function term_list(p) {
		return tail(p);
	}




	function add_poly(p1, p2) {
		return is_same_variable(variable(p1), variable(p2))
			? make_poly(variable(p1),
				add_terms(term_list(p1), term_list(p2)))
			: variable(p1) < variable(p2)
				? add_poly(p1, coerce(p1, p2))
				: add_poly(p2, coerce(p2, p1))
	}

	function reduce_poly(p1, p2) {
		return is_same_variable(variable(p1), variable(p2))
			? make_poly(variable(p1),
				reduce_terms(term_list(p1), term_list(p2)))
			: variable(p1) < variable(p2)
				? reduce_terms(p1, coerce(p1, p2))
				: reduce_terms(p2, coerce(p2, p1))
	}

	function add_terms(L1, L2) {
		if (is_empty_termlist(L1)) {
			return L2;
		} else if (is_empty_termlist(L2)) {
			return L1;
		} else {
			const t1 = first_term(L1);
			const t2 = first_term(L2);

			return order(t1) > order(t2)
				? adjoin_term(t1,
					add_terms(rest_terms(L1), L2))
				: order(t1) < order(t2)
					? adjoin_term(t2,
						add_terms(L1, rest_terms(L2)))
					: adjoin_term(
						make_term(order(t1),
							add(coeff(t1), coeff(t2))),
						add_terms(rest_terms(L1), rest_terms(L2))
					);
		}
	}

	function coerce(p1, p2) {
		return make_poly(
			variable(p1),
			adjoin_term(
				make_term(0, tag(p2)),
				empty_termlist_like(term_list(p1))
			)
		);
	}

	function coerce_number(p, n) {
		return make_poly(
			variable(p),
			adjoin_term(
				make_term(0, n),
				empty_termlist_like(term_list(p))
			)
		);
	}

	// Multiplication

	function mul_poly(p1, p2) {
		return is_same_variable(variable(p1), variable(p2))
			? make_poly(variable(p1),
				mul_terms(term_list(p1), term_list(p2)))
			: variable(p1) < variable(p2)
				? mul_poly(p1, coerce(p1, p2))
				: mul_poly(p2, coerce(p2, p1))
	}

	function mul_terms(L1, L2) {
		return is_empty_termlist(L1)
			? empty_termlist_like(L1)
			: add_terms(
				mul_term_by_all_terms(first_term(L1), L2),
				mul_terms(rest_terms(L1), L2)
			);
	}

	function mul_term_by_all_terms(t1, L) {
		if (is_empty_termlist(L)) {
			return empty_termlist_like(L);
		} else {
			const t2 = first_term(L);

			return adjoin_term(
				make_term(
					order(t1) + order(t2),
					mul(coeff(t1), coeff(t2))
				),
				mul_term_by_all_terms(t1, rest_terms(L))
			);
		}
	}

	// Exercise 2.91


	function div_poly(p1, p2) {
		if (!is_same_variable(variable(p1), variable(p2))) {
			return error(list(p1, p2),
				"polys not in same var -- div_poly");
		}

		const result = div_terms(
			term_list(p1),
			term_list(p2)
		);

		return list(
			make_poly(variable(p1), head(result)),
			make_poly(variable(p1), head(tail(result)))
		);
	}

	function div_terms(L1, L2) {
		if (is_empty_termlist(L2)) {
			return error(L2, "division by zero polynomial");
		}

		if (is_empty_termlist(L1)) {
			return list(
				empty_termlist_like(L1),
				empty_termlist_like(L1)
			);
		} else {
			const t1 = first_term(L1);
			const t2 = first_term(L2);

			if (order(t2) > order(t1)) {
				return list(empty_termlist_like(L1), L1);
			} else {
				const new_c = div(coeff(t1), coeff(t2));
				const new_o = order(t1) - order(t2);

				const rest_of_result = div_terms(
					add_terms(
						L1,
						mul_term_by_all_terms(
							make_term(new_o, negate(new_c)),
							L2
						)
					),
					L2
				);

				return list(
					adjoin_term(
						make_term(new_o, new_c),
						head(rest_of_result)
					),
					head(tail(rest_of_result))
				);
			}
		}
	}

	// Exercise 2.87

	function is_poly_equal_to_zero(p) {
		function check(ts) {
			return is_empty_termlist(ts)
				? true
				: is_equal_to_zero(coeff(first_term(ts))) &&
				check(rest_terms(ts));
		}

		return check(term_list(p));
	}

	// Exercise 2.88

	function negate_poly(p) {
		function negate_terms(ts) {
			if (is_empty_termlist(ts)) {
				return empty_termlist_like(ts);
			}

			const first = first_term(ts);

			return adjoin_term(
				make_term(
					order(first),
					negate(coeff(first))
				),
				negate_terms(rest_terms(ts))
			);
		}

		return make_poly(
			variable(p),
			negate_terms(term_list(p))
		);
	}

	function sub_poly(p1, p2) {
		return add_poly(p1, negate_poly(p2));
	}

	function pseudoremainder_terms(l1, l2) {
		const o1 = order(first_term(l1));
		const o2 = order(first_term(l2));
		const c = coeff(first_term(l2));
		const factor = math_pow(c, 1 + o1 - o2);

		const ll1 = mul_terms(adjoin_term(make_term(0, factor), empty_termlist_like(l1)), l1);

		const result = div_terms(
			ll1,
			l2
		);

		return head(tail(result));

	}



	function gcd_poly(p1, p2) {
		if (!is_same_variable(variable(p1), variable(p2))) {
			return error(list(p1, p2),
				"polys not in same var -- gcd_poly");
		}
		const t1 = term_list(p1);
		const t2 = term_list(p2);
		const terms = gcd_terms(t1, t2);
		return make_poly(variable(p1), terms);

	}

	function gcd_of_coefficients(ts) {
		if (is_empty_termlist(ts)) {
			return make_javascript_number(0);
		}
		const rest = gcd_of_coefficients(rest_terms(ts));
		const c = coeff(first_term(ts));

		return greatest_common_divisor(c, rest);
	}

	function reduce_terms(n, d) {
		const gcd = gcd_terms(n, d);
		const o1 = math_max(order(first_term(n)), order(first_term(d)));
		const o2 = order(first_term(gcd));
		const c = coeff(first_term(gcd));
		const factor = math_pow(c, 1 + o1 - o2);
		const nn = mul_terms(adjoin_term(make_term(0, factor), empty_termlist_like(n)), n);
		const dd = mul_terms(adjoin_term(make_term(0, factor), empty_termlist_like(d)), d);
		const nnn = div_terms(nn, gcd);

		const ddd = div_terms(dd, gcd);
		const integer_gcd_nnn = gcd_of_coefficients(nnn);
		const integer_gcd = gcd_of_coefficients(adjoin_term(make_term(0, integer_gcd_nnn), ddd));

		return list(
			head(div_terms(nnn, adjoin_term(make_term(0, integer_gcd), empty_termlist_like(n)))),
			head(div_terms(ddd, adjoin_term(make_term(0, integer_gcd), empty_termlist_like(n))))
		)
	}

	function gcd_terms(x, y) {

		function get_gcd(a, b) {
			return is_empty_termlist(b) ? a : get_gcd(b, pseudoremainder_terms(a, b));
		}

		const g = get_gcd(x, y);
		const coeffs_gcd = gcd_of_coefficients(g)
		return head(div_terms(g, adjoin_term(make_term(0, coeffs_gcd), empty_termlist_like(a))))
	}

	// Interface to the rest of the system

	function tag(p) {
		return attach_tag("polynomial", p);
	}

	put("add", list("polynomial", "polynomial"),
		(p1, p2) => tag(add_poly(normalize_poly(p1), normalize_poly(p2))));

	put("sub", list("polynomial", "polynomial"),
		(p1, p2) => tag(sub_poly(normalize_poly(p1), normalize_poly(p2))));

	put("mul", list("polynomial", "polynomial"),
		(p1, p2) => tag(mul_poly(normalize_poly(p1), normalize_poly(p2))));

	put("div", list("polynomial", "polynomial"),
		(p1, p2) => map(tag, div_poly(p1, p2)));

	put("make", "polynomial",
		(variable, terms) =>
			tag(make_poly(variable, terms)));

	put("is_equal_to_zero", list("polynomial"),
		is_poly_equal_to_zero);

	put("negate", list("polynomial"),
		p => tag(negate_poly(p)));
	put("add", list("polynomial", "javascript_number"), (p, n) => tag(add_poly(p, coerce_number(p, n))))
	put("add", list("javascript_number", "polynomial"), (n, p) => tag(add_poly(p, coerce_number(p, n))))
	put("mul", list("polynomial", "javascript_number"), (p, n) => tag(mul_poly(p, coerce_number(p, n))))
	put("mul", list("javascript_number", "polynomial"), (n, p) => tag(mul_poly(p, coerce_number(p, n))))
	put("greatest_common_divisor", list("polynomial", "polynomial"), (p1, p2) => tag(gcd_poly(normalize_poly(p1), normalize_poly(p2))))




	return "done";
}

install_polynomial_package();

function make_polynomial(variable, terms) {
	return get("make", "polynomial")(variable, terms);
}

// Tests

// P(y) = (x + 1)y² + 3



// Q(z) = (y + x + 2)z + 4


/* const rat1 = make_rational(
	make_polynomial(
		"x",
		make_sparse_termlist(list(
			make_term(1, make_javascript_number(1)),
			make_term(0, make_javascript_number(1))
		))
	),
	make_polynomial(
		"x",
		make_sparse_termlist(list(
			make_term(3, make_javascript_number(1)),
			make_term(0, make_javascript_number(-1))
		))
	),
)
const rat2 = make_rational(
	make_polynomial(
		"x",
		make_sparse_termlist(list(
			make_term(1, make_javascript_number(1)),

		))
	),
	make_polynomial(
		"x",
		make_sparse_termlist(list(
			make_term(2, make_javascript_number(1)),
			make_term(0, make_javascript_number(-1))
		))
	),
) */
const p1 = make_polynomial(
	"x",
	make_sparse_termlist(
		list(
			make_term(2, 1),
			make_term(1, -2),
			make_term(0, 1),
		)
	)
);
const p2 = make_polynomial(
	"x",
	make_sparse_termlist(
		list(
			make_term(2, 11),
			make_term(0, 7),
		)
	)
);
const p3 = make_polynomial(
	"x",
	make_sparse_termlist(
		list(
			make_term(1, 13),
			make_term(0, 5),
		)
	)
);
const q1 = mul(p1, p2);
const q2 = mul(p1, p3);
const gcd = greatest_common_divisor(q1, q2);
console.log(print(q1), "\n", print(q2), "\n", print(gcd))

