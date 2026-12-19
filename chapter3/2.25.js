function assoc(key, records) {
    return is_null(records)
        ? undefined
        : equal(key, head(head(records)))
            ? head(records)
            : assoc(key, tail(records));
}

function make_table() {
    const table_tag = pair(null, null);
    const local_table = pair(table_tag, null);

    function is_subtable(x) {
        return is_pair(x) && head(x) === table_tag;
    }

    function lookup(list_of_keys) {
        if (is_null(list_of_keys)) {
            return error("no keys");
        }

        function recurse(lk, t) {
            const record = assoc(head(lk), tail(t));

            if (is_undefined(record)) {
                return undefined;
            }

            const rest = tail(lk);
            const contents = tail(record);

            if (is_null(rest)) {
                return is_subtable(contents)
                    ? undefined
                    : contents;
            }

            return is_subtable(contents)
                ? recurse(rest, contents)
                : undefined;
        }

        return recurse(list_of_keys, local_table);
    }

    function insert(list_of_keys, value) {
        if (is_null(list_of_keys)) {
            return error("no keys");
        }

        function recurse(lk, t) {
            const key = head(lk);
            let record = assoc(key, tail(t));

            if (is_undefined(record)) {
                record = pair(key, undefined);

                set_tail(
                    t,
                    pair(record, tail(t))
                );
            }

            if (is_null(tail(lk))) {
                set_tail(record, value);
                return;
            }

            if (!is_subtable(tail(record))) {
                set_tail(record, pair(table_tag, null));
            }

            recurse(tail(lk), tail(record));
        }

        recurse(list_of_keys, local_table);
    }

    function dispatch(m) {
        return m === "lookup"
            ? lookup
            : m === "insert"
                ? insert
                : error(m, "unknown operation -- table");
    }

    return dispatch;
}