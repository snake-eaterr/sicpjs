function right_split(painter, n) {
    if (n === 0) {
        return painter;
    } else {
        const smaller = right_split(painter, n - 1);
        return beside(painter, below(smaller, smaller));
    }
}

/* 
* *
  *
  * *
    *
  * *
    * 
  
*/


function split(first, second) {
    const build = (painter, n) => {
        if (n === 0) {
            return painter;
        } else {
            const smaller = build(painter, n - 1);
            return first(painter, second(smaller, smaller));
        }
    }
    return build;
}

const right_split = split(beside, below);
const up_split = split(below, beside);
