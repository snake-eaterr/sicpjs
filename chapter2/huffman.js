import { is_null, is_pair, pair, head, tail, display_list, list, error, append, length } from "sicp";

function make_leaf(symbol, weight) {
	return list("leaf", symbol, weight);
}
function is_leaf(object) {
	return head(object) === "leaf";
}
function symbol_leaf(x) {
	return head(tail(x));
}
function weight_leaf(x) {
	return head(tail(tail(x)));
}


function make_code_tree(left, right) {
	return list("code_tree", left, right,
		append(symbols(left), symbols(right)),
		weight(left) + weight(right));
}

function left_branch(tree) {
	return head(tail(tree));
}
function right_branch(tree) {
	return head(tail(tail(tree)));
}
function symbols(tree) {
	return is_leaf(tree)
		? list(symbol_leaf(tree))
		: head(tail(tail(tail(tree))));
}
function weight(tree) {
	return is_leaf(tree)
		? weight_leaf(tree)
		: head(tail(tail(tail(tail(tree)))));
}


function make_leaf_set(pairs) {
	if (is_null(pairs)) {
		return null;
	} else {
		const first_pair = head(pairs);
		return adjoin_set(
			make_leaf(head(first_pair),
				// symbol
				head(tail(first_pair))), // frequency
			make_leaf_set(tail(pairs)));
	}
}


const sample_tree =
	make_code_tree(
		make_leaf("A", 4),
		make_code_tree(
			make_leaf("B", 2),
			make_code_tree(
				make_leaf("D", 1),
				make_leaf("C", 1))));
const sample_message = list(0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0);


function decode(bits, tree) {
	function decode_1(bits, current_branch) {
		if (is_null(bits)) {
			return null;
		} else {
			const next_branch = choose_branch(head(bits),
				current_branch);
			return is_leaf(next_branch)
				? pair(symbol_leaf(next_branch),
					decode_1(tail(bits), tree))
				: decode_1(tail(bits), next_branch);
		}
	}
	return decode_1(bits, tree);
}

function choose_branch(bit, branch) {
	return bit === 0
		? left_branch(branch)
		: bit === 1
			? right_branch(branch)
			: error(bit, "bad bit -- choose_branch");
}

function encode(message, tree) {
	return is_null(message)
		? null
		: append(encode_symbol(head(message), tree),
			encode(tail(message), tree));
}

function includes(x, s) {
	return is_null(s)
		? false
		: x === head(s)
			? x
			: includes(x, tail(s));
}
function encode_symbol(symbol, tree) {
	const left = left_branch(tree);
	const right = right_branch(tree);

	if (includes(symbol, symbols(left))) {
		if (is_leaf(left)) {
			return list(0);
		}
		return pair(0, encode_symbol(symbol, left))
	} else if (includes(symbol, symbols(right))) {
		if (is_leaf(right)) {
			return list(1);
		}
		return pair(1, encode_symbol(symbol, right))
	} else {
		error(symbol, "weird symbol man");
	}
}




function adjoin_set(x, set) {
	return is_null(set)
		? list(x)
		: weight(x) < weight(head(set))
			? pair(x, set)
			: pair(head(set), adjoin_set(x, tail(set)));
}


function generate_huffman_tree(pairs) {
	return successive_merge(make_leaf_set(pairs));
}
function successive_merge(set) {
	if (is_null(set)) {
		return null;
	}

	if (is_null(tail(set))) {
		return head(set);
	}

	const first = head(set);
	const second = head(tail(set));
	return successive_merge(adjoin_set(make_code_tree(first, second), tail(tail(set))));




}
const rocks_songs_alphabet = list(
	list("A", 2),
	list("GET", 2),
	list("JOB", 2),
	list("NA", 16),
	list("SHA", 3),
	list("YIP", 9),
	list("WAH", 1),
	list("BOOM", 1),
)

const huff = generate_huffman_tree(rocks_songs_alphabet);
const rockandroll = list(
	"GET", "A", "JOB",
	"SHA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA",
	"GET", "A", "JOB",
	"SHA", "NA", "NA", "NA", "NA", "NA", "NA", "NA", "NA",
	"WAH", "YIP", "YIP", "YIP", "YIP", "YIP", "YIP", "YIP", "YIP", "YIP",
	"SHA", "BOOM"
)
const res = encode(rockandroll, huff);
console.log(
	display_list(res),
	length(res)
);