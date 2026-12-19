import { accumulate, append, display_list, list, map, pair } from "sicp";

/* 
[3, [2, null]]
[null, [3, null]]
[[[null, [3, null]], [2, null]] 
[]
[3, [2, null]]

*/
function reverse(sequence) {
	return fold_right((x, y) => append(list(y), list(x),), null, sequence);
}
function revserse(sequence) {
	return fold_left((x, y) => pair(y, x), null, sequence);
}



/* 

1  
..
	 
4 ([4, [3, null]] (4, 2) (4, 1))
.
n
*/


function flatmap(f, seq) {
	return accumulate(append, null, map(f, seq));
}

console.log(display_list(flatmap(x => list(x, x), list(1, 2, 3, 4))));


/* 
list(list(1, 1), list(2, 2), list(3, 3), list(4, 4))
pair(3)

*/


function permutations(s) {
	return is_null(s)             // empty set?
		? list(null)           // sequence containing empty set
		: flatmap(
				x => map(
					p => pair(x, p),
					permutations(remove(x, s)) // list(3)
				),
				s
		);
}



/*
list(1, 2, 3)
list(2, 3)
list(3)
list(null)
pair(3, list(null))
list(3)

list(2, 3)
*/
