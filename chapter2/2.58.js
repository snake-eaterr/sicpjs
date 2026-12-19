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
                    : list(m1, "*", m2);
}


function number_equal(exp, num) {
    return is_number(exp) && exp === num;
}

function make_sum(a1, a2) {
    return number_equal(a1, 0)
        ? a2
        : number_equal(a2, 0)
            ? a1
            : is_number(a1) && is_number(a2)
                ? a1 + a2
                : list(a1, "+", a2);
}



function is_char_in_top_level(char, x) {
    return is_null(x)
        ? null
        : head(x) === char
            ? char
            : search_top_level(char, tail(x));
}
function list_before_char(char, x) {
    return is_null(x) || head(x) === char
        ? null
        : pair(head(x), list_before_char(char, tail(x)));
}
function list_after_char(char, x) {
    return is_null(x)
        ? null
        : head(x) === char
            ? tail(x)
            : list_after_char(char, tail(x));
}

function is_sum(x) {
    return is_pair(x) && !is_null(is_char_in_top_level("+", x));
}

function is_product(x) {
    return is_pair(x) && head(tail(x)) === "*"
}


function addend(s) {
    const operand = list_before_char("+", s);
    return is_null(tail(operand)) ? head(operand) : operand;
}

function augend(s) {
    const operand = list_after_char("+", s);
    return is_null(tail(operand)) ? head(operand) : operand;
}

function multiplier(s) {
    return head(s);
}
function multiplicand(s) {
    const second = tail(tail(s));
    if (is_product(second)) {
        second;
    }
    return head(second);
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
                    : error(exp, "unknown expression type -- deriv");
}




// list("+", "x", "y", "c", "n")

// + y list()