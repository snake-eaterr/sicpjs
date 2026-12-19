import { head, list, tail } from "sicp";

const x = list(1, 3, list(5, 7), 9);
const y = list(list(7));
const z = list(1, list(2, list(3, list(4, list(5, list(6, 7))))));

const seven = head(tail(head(tail(tail(x)))));
const seven2 = head(head(y));
const seven3 = head(tail(head(tail(head(tail(head(tail(head(tail(head(tail(z))))))))))));

console.log(seven, seven2, seven3)
