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

function segment_length(segment) {
    const p1 = start_segment(segment);
    const p2 = end_segment(segment);


    const dx = x_point(p2) - x_point(p1);
    const dy = y_point(p2) - y_point(p1);

    return Math.sqrt(dx * dx + dy * dy);
}


function make_rectangle(width_segment, length_segment) {
    return pair(width_segment, length_segment);
}

function width_segment(rectangle) {
    return head(rectangle);
}

function length_segment(rectangle) {
    return tail(rectangle);
}

function length(rectangle) {
    const segment = length_segment(rectangle);
    return segment_length(segment);

}
function width(rectangle) {
     const segment = width_segment(rectangle);
    return segment_length(segment);

}
function perimeter(rectangle) {
    return 2 * (length(rectangle) + width(rectangle));
}

function area(rectangle) {
    return length(rectangle) * width(rectangle);
}

const rectangle_width = make_segment(
    make_point(8, 3),
    make_point(20, 3)
);

const rectangle_length = make_segment(
    make_point(4, 6),
    make_point(4, 20)
)
const rectangle = make_rectangle(rectangle_width, rectangle_length);
console.log(perimeter(rectangle), area(rectangle))


