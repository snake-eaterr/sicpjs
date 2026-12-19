
import {
    pair,
    head,
    tail,
    is_null,
    member,
    list,
    display,
    stringify,
    error,
    math_sqrt,
} from "sicp";

// ============================================================
// Constraint messages
// ============================================================

function inform_about_value(constraint) {
    return constraint("I have a value.");
}

function inform_about_no_value(constraint) {
    return constraint("I lost my value.");
}

function for_each_except(exception, fun, items) {
    if (is_null(items)) {
        return "done";
    }
    if (head(items) !== exception) {
        fun(head(items));
    }
    return for_each_except(exception, fun, tail(items));
}

// ============================================================
// Connector representation
// ============================================================

function make_connector() {
    let value = false;
    let informant = false;
    let constraints = null;

    function set_my_value(new_value, setter) {
        if (informant === false) {
            value = new_value;
            informant = setter;
            return for_each_except(
                setter,
                inform_about_value,
                constraints
            );
        }
        if (value !== new_value) {
            return error(
                list(value, new_value),
                "contradiction"
            );
        }
        return "ignored";
    }

    function forget_my_value(retractor) {
        if (informant !== retractor) {
            return "ignored";
        }
        informant = false;
        return for_each_except(
            retractor,
            inform_about_no_value,
            constraints
        );
    }

    function connect_constraint(constraint) {
        if (is_null(member(constraint, constraints))) {
            constraints = pair(constraint, constraints);
        }
        if (informant !== false) {
            inform_about_value(constraint);
        }
        return "done";
    }

    function me(request) {
        if (request === "has_value") {
            return informant !== false;
        }
        if (request === "value") {
            return value;
        }
        if (request === "set_value") {
            return set_my_value;
        }
        if (request === "forget") {
            return forget_my_value;
        }
        if (request === "connect") {
            return connect_constraint;
        }
        return error(
            request,
            "unknown operation -- connector"
        );
    }

    return me;
}

// ============================================================
// Connector interface
// ============================================================

function has_value(connector) {
    return connector("has_value");
}

function get_value(connector) {
    return connector("value");
}

function set_value(connector, new_value, informant) {
    return connector("set_value")(new_value, informant);
}

function forget_value(connector, retractor) {
    return connector("forget")(retractor);
}

function connect(connector, constraint) {
    return connector("connect")(constraint);
}

// ============================================================
// Primitive constraints
// ============================================================

function adder(a1, a2, sum) {
    function process_new_value() {
        if (has_value(a1) && has_value(a2)) {
            set_value(
                sum,
                get_value(a1) + get_value(a2),
                me
            );
        } else if (has_value(a1) && has_value(sum)) {
            set_value(
                a2,
                get_value(sum) - get_value(a1),
                me
            );
        } else if (has_value(a2) && has_value(sum)) {
            set_value(
                a1,
                get_value(sum) - get_value(a2),
                me
            );
        }
    }

    function process_forget_value() {
        forget_value(sum, me);
        forget_value(a1, me);
        forget_value(a2, me);
        process_new_value();
    }

    function me(request) {
        if (request === "I have a value.") {
            process_new_value();
        } else if (request === "I lost my value.") {
            process_forget_value();
        } else {
            error(request, "unknown request -- adder");
        }
    }

    connect(a1, me);
    connect(a2, me);
    connect(sum, me);
    return me;
}

function multiplier(m1, m2, product) {
    function process_new_value() {
        if (
            (has_value(m1) && get_value(m1) === 0) ||
            (has_value(m2) && get_value(m2) === 0)
        ) {
            set_value(product, 0, me);
        } else if (has_value(m1) && has_value(m2)) {
            set_value(
                product,
                get_value(m1) * get_value(m2),
                me
            );
        } else if (has_value(product) && has_value(m1)) {
            set_value(
                m2,
                get_value(product) / get_value(m1),
                me
            );
        } else if (has_value(product) && has_value(m2)) {
            set_value(
                m1,
                get_value(product) / get_value(m2),
                me
            );
        }
    }

    function process_forget_value() {
        forget_value(product, me);
        forget_value(m1, me);
        forget_value(m2, me);
        process_new_value();
    }

    function me(request) {
        if (request === "I have a value.") {
            process_new_value();
        } else if (request === "I lost my value.") {
            process_forget_value();
        } else {
            error(request, "unknown request -- multiplier");
        }
    }

    connect(m1, me);
    connect(m2, me);
    connect(product, me);
    return me;
}

function constant(value, connector) {
    function me(request) {
        return error(
            request,
            "unknown request -- constant"
        );
    }

    connect(connector, me);
    set_value(connector, value, me);
    return me;
}

// ============================================================
// Probe
// ============================================================

function probe(name, connector) {
    function me(request) {
        if (request === "I have a value.") {
            display(
                "Probe: " + name + " = " +
                stringify(get_value(connector))
            );
        } else if (request === "I lost my value.") {
            display("Probe: " + name + " = ?");
        } else {
            error(request, "unknown request -- probe");
        }
    }

    connect(connector, me);
    return me;
}

// ============================================================
// Compound constraint: Celsius / Fahrenheit converter
// ============================================================

function celsius_fahrenheit_converter(c, f) {
    const u = make_connector();
    const v = make_connector();
    const w = make_connector();
    const x = make_connector();
    const y = make_connector();

    multiplier(c, w, u);
    multiplier(v, x, u);
    adder(v, y, f);

    constant(9, w);
    constant(5, x);
    constant(32, y);

    return "ok";
}

function average(a, b, c) {
    const half = make_connector();
    const u = make_connector();
    const v = make_connector();
    multiplier(a, half, u);
    multiplier(b, half, v);
    adder(u, v, c);
    constant(1 / 2, half);

    return "ok";
}

// ============================================================
// Example from the section
// Uncomment to run
// ============================================================

const a = make_connector();
const b = make_connector();
const c = make_connector();

average(a, b, c);

probe("a", a);
probe("b", b);
probe("c", c);


set_value(a, 12, "user");
set_value(c, 18.5, "user");


function squarer(a, b) {
    function process_new_value() {
        if (has_value(b)) {
            if (get_value(b) < 0) {
                error(get_value(b), "square less than 0 -- squarer");
            } else {
                set_value(a, math_sqrt(get_value(b)), me)
            }
        } else {
            if (has_value(a)) {
                set_value(b, get_value(a) * get_value(a), me)
            }
        }
    }

    function process_forget_value() {
        forget_value(a, me);
        forget_value(b, me);
        process_new_value();
    }

    function me(request) {
        if (request === "I have a value.") {
            process_new_value();
        } else if (request === "I lost my value.") {
            process_forget_value();
        } else {
            error(request, "unknown request -- multiplier");
        }
    }

    connect(a, me);
    connect(b, me);


    return me;
}
function cminus(a, b) {
    const z = make_connector();
    adder(a, -b);
    return z;
}
function cmul(a, b) {
    const z = make_connector();
    multiplier(a, b, z);
    return z;
}

function cdiv(a, b) {
    const z = make_connector();
    multiplier(a, 1/b, z);
    return z;
}

function cdiv(a) {
    return constant(a);
}