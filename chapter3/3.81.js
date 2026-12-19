import { display, head, is_null, tail, pair, list, stream_tail } from "sicp";

const m = 200560490131;
const a = 1103515245;
const b = 12345;

function rand_update(x) {
    return (a * x + b) % m;
}

const random_init = 123456789;


function stream_map(f, s) {
    return is_null(s)
        ? null
        : pair(
            f(head(s)),
            () => stream_map(f, stream_tail(s))
        );
}

function stream_map_2(f, s1, s2) {
    return is_null(s1) || is_null(s2)
        ? null
        : pair(
            f(head(s1), head(s2)),
            () => stream_map_2(f, stream_tail(s1), stream_tail(s2))
        );
}

const random_numbers =
    pair(
        random_init,
        () => stream_map(rand_update, random_numbers)
    );

const requests = pair(list("generate"), () => stream_map((x) => head(x) === "generate" ? list("reset", random_init) : list("generate"), requests))
const random_numbers_with_reset =
    pair(
        random_init,
        () => stream_map_2((r, n) => head(r) === "generate" ? rand_update(n) : rand_update(head(tail(r))), requests, random_numbers_with_reset)
    )
function display_stream(s, n) {
    if (n <= 0) {
        return;
    }
    console.log(head(s));
    display_stream(stream_tail(s), n - 1);

}

display_stream(random_numbers_with_reset, 30)

function random_in_range(low, high) {
    const range = high - low;
    return low + math_random() * range;
}


function random_in_range_stream(low, high) {
    const random_numbers = pair(
        random_in_range(low, high),
        () => random_in_range_stream(low, high)
    )
    return random_numbers;
}

function monte_carlo(experiment_stream, passed, failed) {
    function next(passed, failed) {
        return pair(passed / (passed + failed),
            () => monte_carlo(stream_tail(experiment_stream),
                passed, failed));
    }
    return head(experiment_stream)
        ? next(passed + 1, failed)
        : next(passed, failed + 1);
}

function estimate_integral(p, x1, x2, y1, y2) {
    const x_randos = random_in_range_stream(x1, x2);
    const y_randos = random_in_range_stream(y1, y2);

    const carloed = monte_carlo(
        stream_map_2((x, y) => p(x, y), x_randos, y_randos),
        0,
        0
    )
    return stream_map(x => x * ((x2 - x1) * (y2 - y1)), carloed)
}

