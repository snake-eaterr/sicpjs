import { list, accumulate } from "sicp";

function horner_eval(x, coefficient_sequence) {
    return accumulate((this_coeff, higher_terms) => (this_coeff + higher_terms) * x,
        0,
        coefficient_sequence);
}


console.log(horner_eval(2, list(1, 3, 0, 5, 0, 1)));
/* 

an X + zero
*/