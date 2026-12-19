import { head, is_null, list, tail } from "sicp";

function plus_curried(x) {
    return y => x + y;
}
function brooks(curried, list) {
    function traverse(c, l) {
        return is_null(l)
            ? c
            : traverse(c(head(l)), tail(l));
    }

    return traverse(curried(head(list)), tail(list))
}



//console.log(brooks(plus_curried, list(3, 4)));



function brooks_curried(list) {
    return brooks(head(list), tail(list));
}

//console.log(brooks_curried(list(plus_curried , 3, 4)));



console.log(brooks_curried(list(brooks_curried, list(brooks_curried, list(plus_curried, 3, 4)))));