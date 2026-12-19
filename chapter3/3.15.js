import { head, is_null, is_pair, list, pair, set_head, set_tail, tail } from "sicp";

function count_pairs(x) {

    let seen = null;
    function has_it(c, e) {
        return is_null(e)
            ? false
            : head(e) === c
                ? true
                : has_it(c, tail(e))
    }

    function count(c) {
        if (!is_pair(c)) {
            return 0;
        }

        if (has_it(c, seen)) {
            return 0;
        }

        seen = pair(c, seen);
        return count(head(c)) + count(tail(c)) + 1;


    }

    return count(x)



    
}


const a = pair("a", null);
const b = pair(a, a);
const c = pair(b, b);
console.log(count_pairs(c))