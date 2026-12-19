import { is_number } from "sicp";

function make_from_mag_ang(x, y) {
    function dispatch(op) {
        return op === "real_part"
            ? x * math_cos(y)

            : op === "imag_part"
                ? x * math_sin(y)

                : op === "magnitude"
                    ? x
                    : op === "angle"
                        ? y
                        : error(op, "unknown op -- make_from_real_imag");
    }
    return dispatch;
}


function attach_tag(type_tag, contents) {
    
    return is_number(contents) ? contents : pair(type_tag, contents);
}
function type_tag(datum) {
    return is_number(datum)
    ? "number"
    : is_pair(datum)
        ? head(datum)
        : error(datum, "bad tagged datum -- type_tag");
}
function contents(datum) {
    return is_number(datum)
        ? datum
        : is_pair(datum)
            ? tail(datum)
            : error(datum, "bad tagged datum -- contents");
}
