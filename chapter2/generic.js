// Assume put/get, list, pair, head, tail, map, etc. already exist.

const { math_round } = require("sicp");

// --------------------------------------------------
// Generic operations
// --------------------------------------------------

function add(x, y) {
    return apply_generic("add", list(x, y));
}

function raise(x) {
    return apply_generic("raise", list(x));
}


// --------------------------------------------------
// Tagged data
// --------------------------------------------------

function attach_tag(type, contents) {
    return pair(type, contents);
}

function type_tag(x) {
    return head(x);
}

function contents(x) {
    return tail(x);
}


// --------------------------------------------------
// Integer package
// --------------------------------------------------

function install_integer_package() {
    function tag(x) {
        return attach_tag("integer", x);
    }

    put("add", list("integer", "integer"),
        (x, y) => tag(x + y));

    put("make", "integer",
        x => tag(x));

    // 2.83
    put("raise", list("integer"),
        x => make_rational(x, 1));
}

function make_integer(x) {
    return get("make", "integer")(x);
}


// --------------------------------------------------
// Rational package
// --------------------------------------------------

function install_rational_package() {
    function numer(x) {
        return head(x);
    }

    function denom(x) {
        return tail(x);
    }

    function make_rat(n, d) {
        return pair(n, d);
    }

    function tag(x) {
        return attach_tag("rational", x);
    }

    put("add", list("rational", "rational"),
        (x, y) =>
            tag(make_rat(
                numer(x) * denom(y) + numer(y) * denom(x),
                denom(x) * denom(y)
            )));

    put("make", "rational",
        (n, d) => tag(make_rat(n, d)));

    // 2.83
    put("raise", list("rational"),
        x => make_real(numer(x) / denom(x)));
}

function make_rational(n, d) {
    return get("make", "rational")(n, d);
}


// --------------------------------------------------
// Real package
// --------------------------------------------------

function install_real_package() {
    function tag(x) {
        return attach_tag("real", x);
    }

    function project(x) {
        const integer = make_integer(math_round(x));
        return contents(raise(raise(integer))) === x
        ? integer
        : tag(x)
    }

    put("add", list("real", "real"),
        (x, y) => tag(x + y));

    put("make", "real",
        x => tag(x));

    // 2.83
    put("raise", list("real"),
        x => make_complex(x, 0));

    put("project", list("real"), project)
    
}

function make_real(x) {
    return get("make", "real")(x);
}


// --------------------------------------------------
// Complex package
// --------------------------------------------------

// We don't care about rectangular/polar for these exercises.
// Just pretend its contents are pair(real, imaginary).

function install_complex_package() {
    function tag(x) {
        return attach_tag("complex", x);
    }

    put("make", "complex",
        (real, imag) => tag(pair(real, imag)));

    // no raise: complex is top of tower
}

function make_complex(real, imag) {
    return get("make", "complex")(real, imag);
}


// --------------------------------------------------
// 2.84 — type tower
// --------------------------------------------------

const tower = list(
    "integer",
    "rational",
    "real",
    "complex"
);

function tower_level(type) {
    function iter(types, level) {
        return is_null(types)
            ? undefined
            : head(types) === type
                ? level
                : iter(tail(types), level + 1);
    }

    return iter(tower, 0);
}


function apply_generic(op, args) {
    const type_tags = map(type_tag, args);
    const fun = get(op, type_tags);

    if (!is_undefined(fun)) {
        return apply(fun, map(contents, args));
    }

    if (length(args) === 2) {
        const a1 = head(args);
        const a2 = head(tail(args));

        const level1 = tower_level(type_tag(a1));
        const level2 = tower_level(type_tag(a2));

        return level1 < level2
            ? apply_generic(op, list(raise(a1), a2))

            : level2 < level1
                ? apply_generic(op, list(a1, raise(a2)))

                : error(
                    list(op, type_tags),
                    "no method for these types"
                );
    }

    return error(
        list(op, type_tags),
        "no method for these types"
    );
}