function make_mutex() {
    const cell = list(false);
    function the_mutex(m) {
        return m === "acquire"
            ? test_and_set(cell)
                ? the_mutex("acquire") // retry
                : true
            : m === "release"
                ? clear(cell)
                : error(m, "unknown request -- mutex");
    }
    return the_mutex;
}
function clear(cell) {
    set_head(cell, false);
}
function test_and_set(cell) {
    if (head(cell)) {
        return true;
    } else {
        set_head(cell, true);
        return false;
    }
}

function test_and_set_cells(cells) {
    return is_null(cells)
    ? true
    : test_and_set(cells)
    ? test_and_set_cells(tail(cells))
    : false;
}
function make_serializer() {
    const mutex = make_mutex();
    return f => {
        function serialized_f(...args) {
            mutex("acquire");
            const val = f(...args);
            mutex("release");
            return val;
        }
        return serialized_f;
    };
}
function make_n_mutex(n) {
    return n === 0
        ? null
        : pair(false, make_n_mutex(n - 1));
}

function make_semaphore(n) {
    const cells = make_n_mutex();
    function the_semaphore(m) {
        return m === "acquire"
            ? test_and_set_cells(cell)
                ? the_mutex("acquire") // retry
                : true
            : m === "release"
                ? clear(cell)
                : error(m, "unknown request -- semaphore");

    }
}
function make_semaphore(n) {
    const counter_mutex = make_mutex();
    let acquired = 0;
    function test_and_incr() {
        counter_mutex("acquire");
        if (acquired + 1 <= n) {
            acquired = acquired + 1;
        } else {
            counter_mutex("release");
            return test_and_incr();
        }
        counter_mutex("release");
    }
    function decr() {
        counter_mutex("acquire");
        if (acquired === 0) {
            counter_mutex("release");
            return;
        }
        acquired = acquired - 1;
        counter_mutex("realse");
    }
    function the_semaphore(m) {
        if (m === "acquire") {
            test_and_incr();
        } else if (m === "release") {
            decr();
        } else {
            error(m, "unknown request -- semaphore");
        }

    }
    return the_semaphore;
}