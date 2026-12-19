import { map, is_null, tail } from "sicp";

function ripple_carry_adder(a_wires, b_wires, s_wires, c) {

    function recurse(a, b, s, cin) {
        if (is_null(a)) { // assuming all lists are n
            return;
        }

        let cout = is_null(tail(a)) ? c : make_wire();

        full_adder(head(a), head(b), cin, head(s), cout)

        return recurse(
            tail(a),
            tail(b),
            tail(s),
            cout
        );

    }

    return recurse(a_wires, b_wires, s_wires, make_wire())
}





function full_adder(a, b, c_in, sum, c_out) {
    const s = make_wire();
    const c1 = make_wire();
    const c2 = make_wire();
    half_adder(b, c_in, s, c1);
    half_adder(a, s, sum, c2);
    or_gate(c1, c2, c_out);
    return "ok";
}

function half_adder(a, b, s, c) {
    const d = make_wire();
    const e = make_wire();
    or_gate(a, b, d);
    and_gate(a, b, c);
    inverter(c, e);
    and_gate(d, e, s);
    return "ok";
}