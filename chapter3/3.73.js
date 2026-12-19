import { stream_map } from "sicp";




function RC(R, C, dt) {
    function RC1(current, v0) {
        const res_scaled = scale_stream(current, R);
        const cap_scaled = scale_stream(current, 1 / C);
        const integrated = integral(cap_scaled, v0, dt);
        return add_streams(res_scaled, integrated);
    }
    return RC1;
}


function make_zero_crossings(input_stream) {
    const smoothed = smooth(input_stream);
    return stream_map_2(
        sign_change_detector,
        smoothed,
        pair(0, () => smoothed)
    );


}

function smooth(s) {
    return stream_map_2(
        (x, y) => (x + y) / 2,
        pair(0, () => s)
    )
}

function integers_starting_from(n) {
    return pair(n, () => integers_starting_from(n + 1))
}

const ones = pair(1, () => ones)


const integers = pair(1, () => add_streams(ones, integers));
function integral(delayed_integrand, initial_value, dt) {
    return pair(
        initial_value,
        () => {
            const integrad = delayed_integrand();
            return is_null(integrad)
                ? null
                : integral(
                    () => stream_tail(integrand),
                    dt * head(integrand) + initial_value,
                    dt
                );
        }

    );
}


function solve(f, y0, dt) {
    const y = integral(() => dy, y0, dt);
    const dy = stream_map(f, y);
    return y;
}


function solve_2nd(a, b, dt, y0, dy0) {
    const y = integral(() => dy, y0, dt);
    const scaled_b = scale_stream(y, b);

    const dy = integral(() => ddy, dy0, dt);
    const scaled_a = scale_stream(dy, a);
    const ddy = add_streams(scaled_a, sclab);
    return y;
}

function solve_2nd(f, dt, y0, dy0) {
    const y = integral(() => dy, y0, dt);
    const dy = integral(() => ddy, dy0, dt);
    const ddy = stream_map_2(f, y, dy);
    return y;

}

function RLC(R, L, C, dt) {
    function RLC1(vc0, il0) {
        const vc = integral(() => dvc, vc0, dt);
        const scaled_l = scale_stream(vc, 1/L);

        const il = integral(() => dil, il0, dt);
        const dvc = scale_stream(il, -1/C);
        const scaled_r = scale_stream(il, -R/L);

        const dil = add_streams(scaled_l, scaled_r);

        return pair(vc, il);

    }
    return RLC1;
}