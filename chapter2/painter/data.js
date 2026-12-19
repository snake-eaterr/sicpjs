import { for_each, head, list, map, tail } from "sicp";
import { draw_line } from "./backend.js";

export function make_vect(x, y) {
    return list(x, y);
}

export function xcor_vect(v) {
    return head(v);
}

export function ycor_vect(v) {
    return head(tail(v));
}

export function scale_vect(scalar, v) {
    return make_vect(xcor_vect(v) * scalar, ycor_vect(v) * scalar);
}

export function add_vect(v1, v2) {
    return make_vect(xcor_vect(v1) + xcor_vect(v2), ycor_vect(v1) + ycor_vect(v2));
}

export function sub_vect(v1, v2) {
    return make_vect(xcor_vect(v1) - xcor_vect(v2), ycor_vect(v1) - ycor_vect(v2));
}

export function make_frame(origin, edge1, edge2) {
    return list(origin, edge1, edge2);
}

export function origin_frame(frame) {
    return head(frame);
}

export function edge1_frame(frame) {
    return head(tail(frame));
}

export function edge2_frame(frame) {
    return head(tail(tail(frame)));
}

export function make_segment(start, end) {
    return list(start, end);
}

export function start_segment(seg) {
    return head(seg);
}

export function end_segment(seg) {
    return head(tail(seg));
}


export function frame_coord_map(frame) {
    return v =>
        add_vect(
            origin_frame(frame),
            add_vect(
                scale_vect(xcor_vect(v), edge1_frame(frame)),
                scale_vect(ycor_vect(v), edge2_frame(frame))
            )
        );
}

export function segments_to_painter(segment_list) {
    return frame =>
        for_each(segment =>
            draw_line(
                frame_coord_map(frame)(start_segment(segment)),
                frame_coord_map(frame)(end_segment(segment))
            ),
            segment_list
        );
}