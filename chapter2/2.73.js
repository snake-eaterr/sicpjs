function is_variable(x) {
    return is_string(x);
}
function is_same_variable(v1, v2) {
    return is_variable(v1) &&
        is_variable(v2) && v1 === v2;
}
function is_sum(x) {
    return is_pair(x) && head(x) === "+";
}
function make_sum(a1, a2) {
    return list("+", a1, a2);
}
function make_product(m1, m2) {
    return list("*", m1, m2);
}
function addend(s) {
    return head(tail(s));
}
function augend(s) {
    return head(tail(tail(s)));
}
function is_product(x) {
    return is_pair(x) && head(x) === "*";
}
function multiplier(s) {
    return head(tail(s));
}
function multiplicand(s) {
    return head(tail(tail(s)));
}


function install_deriv_sum() {
    // internal functions
    function deriv(exp, variable) {
        return make_sum(
            deriv(addend(exp), variable),
            deriv(augend(exp), variable)
        )
    }

    put("deriv", "+", deriv);
    return "done";
}


function install_deriv_product() {
    // internal functions
    function deriv(exp, variable) {
        return make_sum(
            make_product(
                multiplier(exp),
                deriv(
                    multiplicand(exp),
                    variable
                )
            ),
            make_product(
                deriv(
                    multiplier(exp),
                    variable
                ),
                multiplicand(exp)
            )
        )
    }

    put("deriv", "*", deriv);
    return "done";
}



install_deriv_sum()
install_deriv_product()
function deriv(exp, variable) {
    return is_number(exp)
        ? 0
        : is_variable(exp)
            ? is_same_variable(exp, variable) ? 1 : 0
            : get("deriv", operator(exp))(operands(exp), variable);
}
function operator(exp) {
    return head(exp);
}
function operands(exp) {
    return tail(exp);
}
