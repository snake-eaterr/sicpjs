import { head, is_null, is_pair, list, pair, stringify, tail } from "sicp";



/* 
[1, null]
[[1, [2, null]], null]

[[1, [2, null]], [3, [4, null]]]
[1, [[2, null], rest]]
[1, [2, null]]
pair(1, 2)


pair(1, pair(2, pair(3, pair(4, null))))
[1, [2, ?]]
*/
function fringe(x) {

	function next_head(p) {
		if (is_null(p)) {
			return p;
		}

		const h = head(p);
		const t = tail(p);

		if (is_null(h)) {
			return next_head(t);
		}

		if (is_pair(h)) {
			return next_head(pair(head(h), pair(tail(h), t)));
		}

		return pair(h, next_head(t));
		
	}


	
	return next_head(x)

}

const x = list(list(1, 2), list(3, 4));
console.log(stringify(fringe(list(x, x))))

