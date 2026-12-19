import { pair, head, tail, error, stringify } from "sicp";

function make_interval(x, y) {
    return pair(x, y);
}
function lower_bound(i) {
    return head(i);
}
function upper_bound(i) {
    return tail(i);
}
function print_interval(i) {
    return "[ " + stringify(lower_bound(i)) +
        " , " + stringify(upper_bound(i)) + " ]";
}

function add_interval(x, y) {
    return make_interval(lower_bound(x) + lower_bound(y),
        upper_bound(x) + upper_bound(y));
}

function spans_zero(x) {
    const l = lower_bound(x);
    const u = upper_bound(x);
    return lower_bound(x) <= 0 && upper_bound(x) >= 0;
}

function is_negative_interval(x) {
    return lower_bound(x) < 0 && upper_bound(x) < 0;
}

function is_positive_interval(x) {
    return lower_bound(x) > 0 && upper_bound(x) > 0;
}

function mul_interval(x, y) {
    const lx = lower_bound(x);
    const ux = upper_bound(x);
    const ly = lower_bound(y);
    const uy = upper_bound(y);

    if (is_negative_interval(x) && is_negative_interval(y)) {
        return make_interval(
            ux * uy,
            lx * ly
        );
    }

    if (is_positive_interval(x) && is_positive_interval(y)) {
        return make_interval(
            lx * ly,
            ux * uy
        );
    }

    if (is_negative_interval(x) && is_positive_interval(y)) {
        return make_interval(
            lx * uy,
            ux * ly
        );
    }

    if (is_positive_interval(x) && is_negative_interval(y)) {
        return make_interval(
            ux * ly,
            lx * uy
        );
    }

    if (spans_zero(x) && is_positive_interval(y)) {
        return make_interval(
            lx * uy,
            ux * uy
        );
    }

    if (spans_zero(x) && is_negative_interval(y)) {
        return make_interval(
            ux * ly,
            lx * ly
        );
    }

    if (is_positive_interval(x) && spans_zero(y)) {
        return make_interval(
            ux * ly,
            ux * uy
        );
    }

    if (is_negative_interval(x) && spans_zero(y)) {
        return make_interval(
            lx * uy,
            lx * ly
        );
    }

    // both span zero
    return make_interval(
        math_min(lx * uy, ux * ly),
        math_max(lx * ly, ux * uy)
    );
}
function div_interval(x, y) {
    return spans_zero(y)
        ? error("error man wtf")
        : mul_interval(x, make_interval(1 / upper_bound(y),
            1 / lower_bound(y)));
}

function sub_interval(x, y) {
    return make_interval(
        lower_bound(x) - upper_bound(y),
        upper_bound(x) - lower_bound(y)
    );
}




function make_center_width(c, w) {
    return make_interval(c - w, c + w);
}
function center(i) {
    return (lower_bound(i) + upper_bound(i)) / 2;
}
function width(i) {
    return (upper_bound(i) - lower_bound(i)) / 2;
}

function make_center_percent(c, p) {
    const dp = c * p / 100;

    return make_interval(
        c - dp, c + dp
    );
}

function percentage(i) {
    return width(i) * 100 / center(i)
}


function par1(r1, r2) {
    return div_interval(mul_interval(r1, r2),
        add_interval(r1, r2));
}
function par2(r1, r2) {
    const one = make_interval(1, 1);
    return div_interval(one,
        add_interval(div_interval(one, r1),
            div_interval(one, r2)));
}

const r1 = make_center_percent(1, 90);
const r2 = make_center_percent(3, 90);

console.log("par1: ", print_interval(par1(r1, r2)))
console.log("par2: ", print_interval(par2(r1, r2)))

const a = make_interval(1, 3);
const b = make_interval(3, 5);

console.log(print_interval(div_interval(a, a)))

console.log("divion of ratios, two ways")
const a1 = make_center_percent(1, 50);
const b1 = make_center_percent(3, 50);
const c1 = make_center_percent(5, 50);
const d1 = make_center_percent(7, 50);

console.log(print_interval(
    div_interval(
        div_interval(a1, b1),
        div_interval(c1, d1)
    )
));


console.log(print_interval(
    mul_interval(
        div_interval(a1, b1),
        div_interval(d1, c1)
    )
));

