import { pair, head, tail, display, stringify } from "sicp";


function make_segment(a, b) {
    return pair(a, b);
}

function start_segment(x) {
    return head(x);
}

function end_segment(x) {
    return tail(x);
}

function make_point(x, y) {
    return pair(x, y);
}

function x_point(point) {
    return head(point);
}

function y_point(point) {
    return tail(point);
}

function midpoint_segment(segment) {

    const start_point = start_segment(segment);
    const end_point = end_segment(segment);

    const x = (x_point(start_point) + x_point(end_point)) / 2;
    const y = (y_point(start_point) + y_point(end_point)) / 2;
    return make_point(x, y)
}

const segment = make_segment(
    make_point(2, 6),
    make_point(4, 7)
);
print_point(midpoint_segment(segment))

function print_point(p) {
    return display("(" +
        stringify(x_point(p)) +
        ", " +
        stringify(y_point(p)) +
        ")");
}
