import { display, head, is_null, tail, pair, error, stream_ref, math_abs, append } from "sicp";

function stream_tail(stream) {
    return tail(stream)();
}

function stream_for_each(fun, s) {
    if (is_null(s)) {
        return true;
    } else {
        fun(head(s));
        return stream_for_each(fun, stream_tail(s));
    }
}



function memo(fun) {
    let already_run = false;
    let result = undefined;
    return () => {
        if (!already_run) {
            result = fun();
            already_run = true;
            return result;
        } else {
            return result;
        }
    };
}

function scale_stream(stream, factor) {
    return stream_map(x => x * factor,
        stream);
}


function stream_map_2(f, s1, s2) {
    return is_null(s1) || is_null(s2)
        ? null
        : pair(
            f(head(s1), head(s2)),
            () => stream_map_2(f, stream_tail(s1), stream_tail(s2))
        );
}

function stream_map_2_optimized(f, s1, s2) {
    return is_null(s1) || is_null(s2)
        ? null
        : pair(
            f(head(s1), head(s2)),
            memo(() => stream_map_2_optimized(f, stream_tail(s1), stream_tail(s2)))
        );
}

function add_streams(s1, s2) {
    return stream_map_2((x1, x2) => x1 + x2, s1, s2);
}

function integers_starting_from(n) {
    return pair(n, () => integers_starting_from(n + 1));
}
const integers = integers_starting_from(1);



function mul_streams(s1, s2) {
    return stream_map_2((x1, x2) => x1 * x2, s1, s2);
}

const factorials = pair(1, () => mul_streams(factorials, stream_tail(integers)));


function partial_sums(S) {
    const sums = pair(head(S), () => add_streams(sums, stream_tail(S)));
    return sums;
}

function display_stream(s, n) {
    if (n <= 0) {
        return;
    }
    console.log(head(s));
    display_stream(stream_tail(s), n - 1);

}

function merge(s1, s2) {
    if (is_null(s1)) {
        return s2;
    } else if (is_null(s2)) {
        return s1;
    } else {
        const s1head = head(s1);
        const s2head = head(s2);
        return s1head < s2head
            ? pair(s1head, () => merge(stream_tail(s1), s2))
            : s1head > s2head
                ? pair(s2head, () => merge(s1, stream_tail(s2)))
                : pair(s1head, () => merge(stream_tail(s1), stream_tail(s2)));
    }
}

const S = pair(1, () => merge(scale_stream(S, 2), merge(scale_stream(S, 3), scale_stream(S, 5))));

const fibs = pair(
    0,
    () => pair(
        1,
        () => add_streams(
            stream_tail(fibs),
            fibs
        )
    )
);

function stream_map(f, s) {
    return is_null(s)
        ? null
        : pair(f(head(s)),
            () => stream_map(f, stream_tail(s)));
}

function integrate_series(power_series) {
    let n = 0;
    function coeff(x) {
        n = n + 1;
        return x * 1 / n;
    }
    return stream_map(coeff, power_series)
}


const cosine_series = pair(1, () => integrate_series(stream_map((x) => -x, sine_series)));
const sine_series = pair(0, () => integrate_series(cosine_series));


function mul_series(s1, s2) {
    return pair(
        head(s1) * head(s2),
        () => add_streams(
            scale_stream(stream_tail(s2), head(s1)),
            mul_series(stream_tail(s1), s2)
        )
    );
}

function invert_unit_series(s) {
    const x = pair(
        1,
        () => mul_series(stream_map(x => -x, stream_tail(s)), x)
    );
    return x;
}

function div_series(num, den) {
    if (head(den) === 0) {
        return error("zero den");
    }
    const unit_den = scale_stream(den, 1 / head(den));
    return scale_stream(
        mul_series(num, invert_unit_series(unit_den)),
        1 / head(den)
    );
}

const tan_series = div_series(sine_series, cosine_series);
function square(x) {
    return x * x;
}

function pi_summands(n) {
    return pair(1 / n, () => stream_map(x => - x, pi_summands(n + 2)));
}
const pi_stream = scale_stream(partial_sums(pi_summands(1)), 4);

function euler_transform(s) {
    const s0 = stream_ref(s, 0);
    // Sn–1
    const s1 = stream_ref(s, 1);
    // Sn
    const s2 = stream_ref(s, 2);
    // Sn+1
    return pair(s2 - square(s2 - s1) / (s0 + (-2) * s1 + s2),
        memo(() => euler_transform(stream_tail(s))));
}

display_stream(euler_transform(pi_stream), 100);

function sqrt_stream(x) {
    return pair(
        1,
        (() => stream_map(
            guess => sqrt_improve(guess, x),
            sqrt_stream(x)
        ))
    );
}

function sqrt_stream_optimized_2(x) {
    const guesses = pair(1,
        memo(() => stream_map(guess =>
            sqrt_improve(guess, x),
            guesses)));
    return guesses;
}




function pairs(s, t) {
    return pair(
        list(head(s), head(t)),
        () => interleave(
            stream_map(
                x => list(head(s), x),
                stream_tail(t)
            ),
            pairs(
                stream_tail(s),
                stream_tail(t)
            )
        )
    );
}

const s = pairs(integers, integers);


function triples(s, t, u) {
    return pair(
        list(head(s), head(t), head(u)),
        () => interleave(
            stream_map(
                x => append(list(head(s)), x),
                stream_tail(pairs(t, u))
            ),
            triples(stream_tail(s), stream_tail(t), stream_tail(u))
        )
    );
}

const tris = triples(integers, integers, integers);
const pythagorean_triplers = stream_filter(
    x => square(head(x)) + square(head(tail(x))) === head(tail(tail(x))),
    tris
)


function merge_weighted(s1, s2, weight) {
    if (is_null(s1)) {
        return s2;
    } else if (is_null(s2)) {
        return s1;
    } else {
        const s1head = head(s1);
        const s2head = head(s2);
        const s1weight = weight(head(s1head), head(tail(s1head)));
        const s2weight = weight(head(s2head), head(tail(s2head)));

        return s1weight < s2weight
            ? pair(s1head, () => merge(stream_tail(s1), s2))
            : s1weight > s2weight
                ? pair(s2head, () => merge(s1, stream_tail(s2)))
                : pair(s1head, () => merge(stream_tail(s1), s2));
    }
}

function weighted_pairs(s, t, weight) {
    return pair(
        list(head(s), head(t)),
        () => merge_weighted(
            stream_map(
                x => list(head(s), x),
                stream_tail(t)
            ),
            pairs(
                stream_tail(s),
                stream_tail(t)
            ),
            weight
        )
    );
}
const p = weighted_pairs(integers, integers, (i, j) => i + j);

function not_div_2_3_5(x) {
    return x % 2 !== 0
        && x % 3 !== 0
        && x % 5 !== 0;
}
const other_p = stream_filter(
    x => not_div_2_3_5(head(x)) && not_div_2_3_5(head(tail(x))),
    weighted_pairs(integers, integers, (i, j) => 2 * i + 3 * j + 5 * i * j)
)
function cube(x) {
    return x * x * x;
}

function stream_filter(pred, stream) {
    return is_null(stream)
        ? null
        : pred(head(stream))
            ? pair(
                head(stream),
                () => stream_filter(pred, stream_tail(stream))
            )
            : stream_filter(pred, stream_tail(stream));
}

function cubed_sum_weight(i, j) {
    return cube(i) + cube(j)
}

function ramanjun_stream(s) {
    function recurse(st, prev) {
         return is_null(st)
        ? null
        : cubed_sum_weight(head(head(st)), head(tail(head(st)))) === cubed_sum_weight(head(prev), head(tail(prev)))
            ? pair(
                cubed_sum_weight(head(head(st)), head(tail(head(st)))),
                () => recurse(stream_tail(st), head(st))
            )
            : recurse(stream_tail(st), head(st));
    }
    return recurse(stream_tail(s), head(s));
}


const cube_weighted_pairs = weighted_pairs(integers, integers, cubed_sum_weight);
const ramanjum_numbers = ramanjun_stream(cube_weighted_pairs)

function two_squares_sum(i, j) {
    return square(i) + square(j);
}
function two_squares_three_ways_stream(s) {
    function recurse(st, prev1, prev2) {
         return is_null(st)
        ? null
        : two_squares_sum(head(head(st)), head(tail(head(st)))) === two_squares_sum(head(prev1), head(tail(prev1))) && two_squares_sum(head(prev1), head(tail(prev1))) === two_squares_sum(head(prev2), head(tail(prev2)))
            ? pair(
                two_squares_sum(head(head(st)), head(tail(head(st)))),
                () => recurse(stream_tail(stream_tail(stream_tail(st))), head(stream_tail(stream_tail(st))), head(stream_tail(st)))
            )
            : recurse(stream_tail(st), head(st), prev1);
    }
    return recurse(stream_tail(stream_tail(s)), head(stream_tail(s)), head(stream_tail(s)));
}