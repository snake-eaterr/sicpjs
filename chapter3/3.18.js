import { set_tail, is_null, tail, list, pair, head, set_head } from "sicp";

function make_cycle(x) {
	set_tail(last_pair(x), x);
	return x;
}


function last_pair(x) {
	return is_null(tail(x))
		? x
		: last_pair(tail(x));
}


const z = make_cycle(list("a", "b", "c"));


function has_cycle(x) {
	let seen = null;


	function has_it(c, e) {
		return is_null(e)
			? false
			: head(e) === c
				? true
				: has_it(c, tail(e))
	}

	function search(l) {
		if (is_null(l)) {
			return false;
		}

		if (has_it(l, seen)) {
			return true;
		}
		seen = pair(l, seen);

		return search(tail(l))
	}

	return search(x)
}

console.log(has_cycle(z));


function clever_has_cycle(x) {
	if (is_null(x)) {
		return false;
	}


	function recurse(slow, fast) {
		if (is_null(tail(slow))) {
			return false;
		}
		if (is_null(tail(tail(fast)))) {
			return false;
		}
		if (slow === fast) {
			return true;
		}
		return recurse(tail(slow), tail(tail(fast)));
	}

	return recurse(x, x)
}


/* 
[a, [b, [c, ...]]]

*/