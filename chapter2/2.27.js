import { display_list, head, is_null, is_pair, list, pair, stringify, tail } from "sicp";

function append(list1, list2) {
	return is_null(list1)
		? list2
		: pair(head(list1), append(tail(list1), list2));
}

function deep_reverse(items) {
	return is_null(items)
		? null
		: !is_pair(items)
			? items
			: append(
				deep_reverse(tail(items)),
				list(deep_reverse(head(items)))
			);
}

const x = list(list(1, 2), list(3, 4));

console.log(stringify(deep_reverse(x)))


function reverse(items) {
	function build(items) {
		if (is_null(items)) {
			return x => x;
		}

		const rest = build(tail(items));

		return result =>
			rest(pair(head(items), result));
	}

	return build(items)(null);
}