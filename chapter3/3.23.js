import { is_null, pair, set_head, set_tail, tail } from "sicp";

function make_deque() {
    return pair(null, null);
}

/* 
[[prev, [item, next]], [prev, [item, next]]]

*/

function front_ptr(deque) {
    return head(deque);
}
function rear_ptr(deque) {
    return tail(deque);
}
function set_front_ptr(deque, item) {
    set_head(deque, item);
}
function set_rear_ptr(deque, item) {
    set_tail(deque, item);
}

function front_deque(deque) {
    return is_empty_deque(deque)
        ? error(deque, "front_deque called with an empty deque")
        : head(tail(front_ptr(deque)));
}
function rear_deque(deque) {
    return is_empty_deque(deque)
        ? error(deque, "front_deque called with an empty deque")
        : head(tail(rear_ptr(deque)));
}
function is_empty_deque(deque) {
    return is_null(front_ptr(deque));
}

function rear_insert_deque(deque, item) {
    if (is_empty_deque(deque)) {
        const new_pair = pair(null, pair(item, null));
        set_front_ptr(deque, new_pair);
        set_rear_ptr(deque, new_pair);
    } else {
        const rear = rear_ptr(deque);
        const new_pair = pair(rear, pair(item, null));
        set_tail(tail(rear), new_pair);
        set_rear_ptr(deque, new_pair);
    }
    return deque;
}

function front_insert_deque(deque, item) {
    if (is_empty_deque(deque)) {
        const new_pair = pair(null, pair(item, null));
        set_front_ptr(deque, new_pair);
        set_rear_ptr(deque, new_pair);
    } else {
        const front = front_ptr(deque);
        const new_pair = pair(null, pair(item, front));
        set_head(front, new_pair);
        set_front_ptr(deque, new_pair);
    }
    return deque;
}


function front_delete_deque(deque) {
    if (is_empty_deque(deque)) {
        return error(deque, "delete_deque called with an empty deque");
    }

    const front = front_ptr(deque);
    const next = tail(tail(front));

    if (is_null(next)) {
        set_front_ptr(deque, null);
        set_rear_ptr(deque, null);
        return deque;
    }

    set_head(next, null);
    set_front_ptr(deque, next);
    return deque;
}
function rear_delete_deque(deque) {
    if (is_empty_deque(deque)) {
        return error(deque, "delete_deque called with an empty deque");
    }

    const rear = rear_ptr(deque);
    const prev = head(rear);
    if (is_null(prev)) {
        set_front_ptr(deque, null);
        set_rear_ptr(deque, null);
        return deque;
    }

    set_tail(tail(prev), null);
    set_rear_ptr(deque, prev);
    return deque;
}


function print_deque(x) {
    return display_list(front_ptr(x))
}