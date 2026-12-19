import { is_string, head, list, is_pair, tail, error, is_number, display_list, is_null, pair } from "sicp";

function is_variable(x) {
    return is_string(x);
}

function is_same_variable(v1, v2) {
    return is_variable(v1) &&
        is_variable(v2) && v1 === v2;
}

function make_product(m1, m2) {
    return number_equal(m1, 0) || number_equal(m2, 0)
        ? 0
        : number_equal(m1, 1)
            ? m2
            : number_equal(m2, 1)
                ? m1
                : is_number(m1) && is_number(m2)
                    ? m1 * m2
                    : list("*", m1, m2);
}

function make_exp(base, expt) {
    return number_equal(expt, 0)
        ? 1
        : number_equal(expt, 1)
            ? base
            : is_number(base) && is_number(expt)
                ? Math.pow(base, expt)
                : list("**", base, expt);
}



function make_sum(a1, a2) {
    return number_equal(a1, 0)
        ? a2
        : number_equal(a2, 0)
            ? a1
            : is_number(a1) && is_number(a2)
                ? a1 + a2
                : list("+", a1, a2);// [a2, null] [a2, [a3, [a4, null]]]
}

function number_equal(exp, num) {
    return is_number(exp) && exp === num;
}


function is_sum(x) {
    return is_pair(x) && head(x) === "+";
}

function is_product(x) {
    return is_pair(x) && head(x) === "*";
}
function is_exp(x) {
    return is_pair(x) && head(x) === "**";
}

function addend(s) {
    return head(tail(s));
}

function augend(s) {
    const second = tail(tail(s));
    if (is_null(tail(second))) {
        return head(second);
    }

    return pair("+", second);
}

function base(s) {
    return head(tail(s));
}

function exponent(s) {
    return head(tail(tail(s)));
}
function multiplier(s) {
    return head(tail(s));
}
function multiplicand(s) {
    const second = tail(tail(s));
   if (is_null(tail(second))) {
        return head(second);
    }

    return pair("*", second);
}

function deriv(exp, variable) {
    return is_number(exp)
        ? 0
        : is_variable(exp)
            ? is_same_variable(exp, variable) ? 1 : 0
            : is_sum(exp)
                ? make_sum(
                    deriv(addend(exp), variable),
                    deriv(augend(exp), variable)
                )
                : is_product(exp)
                    ? make_sum(
                        make_product(
                            multiplier(exp),
                            deriv(multiplicand(exp), variable)
                        ),
                        make_product(
                            deriv(multiplier(exp), variable),
                            multiplicand(exp)
                        )
                    )
                    : is_exp(exp)
                        ? make_product(
                            make_product(
                                exponent(exp),
                                make_exp(
                                    base(exp),
                                    exponent(exp) - 1
                                )
                            ),
                            deriv(base(exp), variable)
                        )
                        : error(exp, "unknown expression type -- deriv");
}

console.log(display_list(deriv(list("*", "x", "y", list("+", "x", 3)), "x")));

// list("+", "x", "y", "c", "n")

// + y list()