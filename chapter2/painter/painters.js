
import { list } from "sicp";
import { make_segment, make_vect, segments_to_painter } from "./data.js";
export function outline_painter() {
    const segments = list(
        make_segment(
            make_vect(0, 0),
            make_vect(0, 1)
        ),
        make_segment(
            make_vect(0, 1),
            make_vect(1, 1)
        ),
        make_segment(
            make_vect(1, 1),
            make_vect(1, 0)
        ),
        make_segment(
            make_vect(1, 0),
            make_vect(0, 0)
        ),
    )

    return segments_to_painter(segments);
}

export function x_painter() {
    const segments = list(
        make_segment(
            make_vect(0, 0),
            make_vect(1, 1)
        ),
        make_segment(
            make_vect(0, 1),
            make_vect(1, 0)
        ),
    )
    return segments_to_painter(segments);
}

export function diamond_painter() {
    const segments = list(
        make_segment(
            make_vect(0.5, 0),
            make_vect(1, 0.5)
        ),
        make_segment(
            make_vect(1, 0.5),
            make_vect(0.5, 1)
        ),
        make_segment(
            make_vect(0.5, 1),
            make_vect(0, 0.5)
        ),
        make_segment(
            make_vect(0, 0.5),
            make_vect(0.5, 0)
        ),
    )
    return segments_to_painter(segments);
}
export function wave_painter() {
    const segments = list(
        // left leg
        make_segment(make_vect(0.00, 0.85), make_vect(0.15, 0.60)),
        make_segment(make_vect(0.15, 0.60), make_vect(0.30, 0.65)),
        make_segment(make_vect(0.30, 0.65), make_vect(0.40, 0.65)),

        // left arm
        make_segment(make_vect(0.00, 0.65), make_vect(0.15, 0.40)),
        make_segment(make_vect(0.15, 0.40), make_vect(0.30, 0.60)),

        // torso left up to neck
        make_segment(make_vect(0.30, 0.60), make_vect(0.35, 0.50)),
        make_segment(make_vect(0.35, 0.50), make_vect(0.30, 0.00)),

        // torso right up to neck
        make_segment(make_vect(0.40, 0.00), make_vect(0.50, 0.30)),
        make_segment(make_vect(0.50, 0.30), make_vect(0.60, 0.00)),

        // right arm
        make_segment(make_vect(0.40, 0.65), make_vect(0.50, 0.65)),
        make_segment(make_vect(0.50, 0.65), make_vect(1.00, 0.35)),

        // right shoulder and head side
        make_segment(make_vect(0.40, 0.65), make_vect(0.50, 0.85)),
        make_segment(make_vect(0.50, 0.85), make_vect(0.60, 0.65)),

        // right upper body
        make_segment(make_vect(0.60, 0.65), make_vect(0.75, 0.65)),
        make_segment(make_vect(0.75, 0.65), make_vect(0.60, 0.85)),
        make_segment(make_vect(0.60, 0.85), make_vect(1.00, 1.00)),

        // right leg
        make_segment(make_vect(0.75, 0.00), make_vect(0.60, 0.45)),
        make_segment(make_vect(0.60, 0.45), make_vect(1.00, 0.15))
    );

    return segments_to_painter(segments);
}

export function house_painter() {
    const segments = list(
        // outer walls
        make_segment(make_vect(0.15, 0.15), make_vect(0.15, 0.55)),
        make_segment(make_vect(0.15, 0.55), make_vect(0.85, 0.55)),
        make_segment(make_vect(0.85, 0.55), make_vect(0.85, 0.15)),
        make_segment(make_vect(0.85, 0.15), make_vect(0.15, 0.15)),

        // roof
        make_segment(make_vect(0.15, 0.55), make_vect(0.50, 0.88)),
        make_segment(make_vect(0.50, 0.88), make_vect(0.85, 0.55)),

        // chimney (left side, so flips are obvious)
        make_segment(make_vect(0.28, 0.72), make_vect(0.28, 0.90)),
        make_segment(make_vect(0.28, 0.90), make_vect(0.36, 0.90)),
        make_segment(make_vect(0.36, 0.90), make_vect(0.36, 0.79)),

        // door
        make_segment(make_vect(0.43, 0.15), make_vect(0.43, 0.38)),
        make_segment(make_vect(0.43, 0.38), make_vect(0.57, 0.38)),
        make_segment(make_vect(0.57, 0.38), make_vect(0.57, 0.15)),

        // left window
        make_segment(make_vect(0.22, 0.28), make_vect(0.35, 0.28)),
        make_segment(make_vect(0.35, 0.28), make_vect(0.35, 0.41)),
        make_segment(make_vect(0.35, 0.41), make_vect(0.22, 0.41)),
        make_segment(make_vect(0.22, 0.41), make_vect(0.22, 0.28)),
        make_segment(make_vect(0.285, 0.28), make_vect(0.285, 0.41)),
        make_segment(make_vect(0.22, 0.345), make_vect(0.35, 0.345)),

        // right window
        make_segment(make_vect(0.65, 0.28), make_vect(0.78, 0.28)),
        make_segment(make_vect(0.78, 0.28), make_vect(0.78, 0.41)),
        make_segment(make_vect(0.78, 0.41), make_vect(0.65, 0.41)),
        make_segment(make_vect(0.65, 0.41), make_vect(0.65, 0.28)),
        make_segment(make_vect(0.65, 0.28), make_vect(0.78, 0.41)),
        make_segment(make_vect(0.65, 0.41), make_vect(0.78, 0.28)),

        // attic window
        make_segment(make_vect(0.46, 0.62), make_vect(0.54, 0.62)),
        make_segment(make_vect(0.54, 0.62), make_vect(0.54, 0.70)),
        make_segment(make_vect(0.54, 0.70), make_vect(0.46, 0.70)),
        make_segment(make_vect(0.46, 0.70), make_vect(0.46, 0.62)),

        // path
        make_segment(make_vect(0.47, 0.15), make_vect(0.40, 0.00)),
        make_segment(make_vect(0.53, 0.15), make_vect(0.64, 0.00))
    );

    return segments_to_painter(segments);
}
