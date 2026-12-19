import {
    pair,
    head,
    tail,
    list,
    is_null,
    set_head,
    set_tail,
    error,
    display,
    stringify,
} from "sicp";

// ============================================================
// FIFO queues (Section 3.3.2)
// ============================================================

function front_ptr(queue) {
    return head(queue);
}

function rear_ptr(queue) {
    return tail(queue);
}

function set_front_ptr(queue, item) {
    set_head(queue, item);
}

function set_rear_ptr(queue, item) {
    set_tail(queue, item);
}

function make_queue() {
    return pair(null, null);
}

function is_empty_queue(queue) {
    return is_null(front_ptr(queue));
}

function front_queue(queue) {
    if (is_empty_queue(queue)) {
        return error(queue, "front_queue called with an empty queue");
    }
    return head(front_ptr(queue));
}

function insert_queue(queue, item) {
    const cell = pair(item, null);
    if (is_empty_queue(queue)) {
        set_front_ptr(queue, cell);
    } else {
        set_tail(rear_ptr(queue), cell);
    }
    set_rear_ptr(queue, cell);
    return queue;
}

function delete_queue(queue) {
    if (is_empty_queue(queue)) {
        return error(queue, "delete_queue called with an empty queue");
    }
    set_front_ptr(queue, tail(front_ptr(queue)));
    return queue;
}

// ============================================================
// Wires (Section 3.3.4)
// ============================================================

function call_each(functions) {
    if (is_null(functions)) {
        return "done";
    }
    head(functions)();
    return call_each(tail(functions));
}

function make_wire() {
    let signal_value = 0;
    let action_functions = null;

    function set_my_signal(new_value) {
        if (new_value === signal_value) {
            return "done";
        }
        signal_value = new_value;
        return call_each(action_functions);
    }

    function accept_action_function(action) {
        action_functions = pair(action, action_functions);
        action();
    }

    function dispatch(message) {
        if (message === "get_signal") {
            return signal_value;
        } else if (message === "set_signal") {
            return set_my_signal;
        } else if (message === "add_action") {
            return accept_action_function;
        }
        return error(message, "unknown operation -- wire");
    }

    return dispatch;
}

function get_signal(wire) {
    return wire("get_signal");
}

function set_signal(wire, new_value) {
    return wire("set_signal")(new_value);
}

function add_action(wire, action) {
    return wire("add_action")(action);
}

// ============================================================
// Agenda: sorted time segments containing FIFO queues
// ============================================================

function make_time_segment(time, queue) {
    return pair(time, queue);
}

function segment_time(segment) {
    return head(segment);
}

function segment_queue(segment) {
    return tail(segment);
}

function make_agenda() {
    return list(0);
}

function current_time(agenda) {
    return head(agenda);
}

function set_current_time(agenda, time) {
    set_head(agenda, time);
}

function segments(agenda) {
    return tail(agenda);
}

function set_segments(agenda, segs) {
    set_tail(agenda, segs);
}

function first_segment(agenda) {
    return head(segments(agenda));
}

function rest_segments(agenda) {
    return tail(segments(agenda));
}

function is_empty_agenda(agenda) {
    return is_null(segments(agenda));
}

function add_to_agenda(time, action, agenda) {
    function earlier_than_first(segs) {
        return is_null(segs) || time < segment_time(head(segs));
    }

    function new_segment() {
        const queue = make_queue();
        insert_queue(queue, action);
        return make_time_segment(time, queue);
    }

    function insert_after_or_into(segs) {
        const segment = head(segs);
        if (segment_time(segment) === time) {
            insert_queue(segment_queue(segment), action);
            return;
        }

        const following = tail(segs);
        if (earlier_than_first(following)) {
            set_tail(segs, pair(new_segment(), following));
        } else {
            insert_after_or_into(following);
        }
    }

    const existing = segments(agenda);
    if (earlier_than_first(existing)) {
        set_segments(agenda, pair(new_segment(), existing));
    } else {
        insert_after_or_into(existing);
    }
}

function first_agenda_item(agenda) {
    if (is_empty_agenda(agenda)) {
        return error(agenda, "agenda is empty -- first_agenda_item");
    }
    const first = first_segment(agenda);
    set_current_time(agenda, segment_time(first));
    return front_queue(segment_queue(first));
}

function remove_first_agenda_item(agenda) {
    const queue = segment_queue(first_segment(agenda));
    delete_queue(queue);
    if (is_empty_queue(queue)) {
        set_segments(agenda, rest_segments(agenda));
    }
}

// ============================================================
// Simulator timing
// ============================================================

const the_agenda = make_agenda();

const inverter_delay = 2;
const and_gate_delay = 3;
const or_gate_delay = 5;

function after_delay(delay, action) {
    add_to_agenda(
        current_time(the_agenda) + delay,
        action,
        the_agenda
    );
}

function propagate() {
    if (is_empty_agenda(the_agenda)) {
        return "done";
    }
    const action = first_agenda_item(the_agenda);
    action();
    remove_first_agenda_item(the_agenda);
    return propagate();
}

// ============================================================
// Primitive logic and gates
// ============================================================

function logical_not(signal) {
    if (signal === 0) return 1;
    if (signal === 1) return 0;
    return error(signal, "invalid signal");
}

function logical_and(s1, s2) {
    if (s1 !== 0 && s1 !== 1) {
        return error(s1, "invalid signal");
    }
    if (s2 !== 0 && s2 !== 1) {
        return error(s2, "invalid signal");
    }
    return s1 === 1 && s2 === 1 ? 1 : 0;
}

function logical_or(s1, s2) {
    if (s1 !== 0 && s1 !== 1) {
        return error(s1, "invalid signal");
    }
    if (s2 !== 0 && s2 !== 1) {
        return error(s2, "invalid signal");
    }
    return s1 === 1 || s2 === 1 ? 1 : 0;
}

function inverter(input, output) {
    function invert_input() {
        const result = logical_not(get_signal(input));
        after_delay(
            inverter_delay,
            () => set_signal(output, result)
        );
    }
    add_action(input, invert_input);
    return "ok";
}

function and_gate(a1, a2, output) {
    function update_output() {
        const result = logical_and(
            get_signal(a1),
            get_signal(a2)
        );
        after_delay(
            and_gate_delay,
            () => set_signal(output, result)
        );
    }
    add_action(a1, update_output);
    add_action(a2, update_output);
    return "ok";
}

// Exercise 3.28: primitive OR gate

function or_gate(a1, a2, output) {
    function update_output() {
        const result = logical_or(
            get_signal(a1),
            get_signal(a2)
        );
        after_delay(
            or_gate_delay,
            () => set_signal(output, result)
        );
    }
    add_action(a1, update_output);
    add_action(a2, update_output);
    return "ok";
}

// ============================================================
// Compound circuits
// ============================================================

function half_adder(a, b, s, c) {
    const d = make_wire();
    const e = make_wire();

    or_gate(a, b, d);
    and_gate(a, b, c);
    inverter(c, e);
    and_gate(d, e, s);

    return "ok";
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

// ============================================================
// Observing signals
// ============================================================

function probe(name, wire) {
    add_action(wire, () =>
        display(
            name + " " +
            stringify(current_time(the_agenda)) +
            ", new value = " +
            stringify(get_signal(wire))
        )
    );
}

// ============================================================
// Sample simulation from the book
// ============================================================

const input_1 = make_wire();
const input_2 = make_wire();
set_signal(input_2, 1);
const output = make_wire();

probe("output", output);


and_gate(input_1, input_2, output);


set_signal(input_1, 1);

set_signal(input_2, 0);
propagate();