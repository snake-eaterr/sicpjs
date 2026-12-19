function make_queue() {
    let front_ptr = null;
    let rear_ptr = null;


    function set_front_ptr(item) {
        front_ptr = item;
    }
    function set_rear_ptr(item) {
        rear_ptr = item;
    }

   

    function dispatch(m) {
        return m === "front_ptr"
        ? front_ptr
        : m === "rear_ptr"
        ? rear_ptr
        : m === "set_front_ptr"
        ? set_front_ptr
        : m === "set_rear_pt"
        ? set_rear_ptr
        : error("wrong argument man");
    }
    return dispatch;
}


function is_empty_queue(queue) {
    return is_null(queue("front_ptr"));
}

function front_queue(queue) {
    return is_empty_queue(queue)
        ? error(queue, "front_queue called with an empty queue")
        : head(queue("front_ptr"));
}

function insert_queue(queue, item) {
    const new_pair = pair(item, null);
    if (is_empty_queue(queue)) {
        queue("set_front_ptr")(new_pair);
        queue("set_rear_ptr")(new_pair);
    } else {
        set_tail(queue("front_ptr"), new_pair);
        queue("set_rear_ptr")(new_pair);
    }
    return queue;
}
function delete_queue(queue) {
    if (is_empty_queue(queue)) {
        error(queue, "delete_queue called with an empty queue");
    } else {
        queue("set_front_ptr")(tail());
        set_front_ptr(queue, tail(queue("front_ptr")));
        return queue;
    }
}