import { frame_coord_map, make_frame, make_vect, sub_vect } from "./data.js";


export function transform_painter(painter, origin,
    corner1, corner2) {
    return frame => {
        const m = frame_coord_map(frame);
        const new_origin = m(origin);
        return painter(make_frame(
            new_origin,
            sub_vect(m(corner1),
                new_origin),
            sub_vect(m(corner2),
                new_origin)));
    };
}
export function flip_horiz(painter) {
    return transform_painter(painter,
        make_vect(1, 0),
        make_vect(0, 0),
        make_vect(1, 1));

}

export function rotate180(painter) {
    return transform_painter(painter,
        make_vect(1, 1),
        make_vect(0, 1),
        make_vect(1, 0));
}

export function rotate270(painter) {
    return transform_painter(painter,
        make_vect(0, 1),
        make_vect(0, 0),
        make_vect(1, 1));
}

export function rotate90(painter) {
    return transform_painter(painter,
        make_vect(1, 0),
        make_vect(1, 1),
        make_vect(0, 0));
}

export function shrink_to_upper_right(painter) {
    return transform_painter(painter,
        make_vect(0.5, 0.5),
        make_vect(1, 0.5),
        make_vect(0.5, 1));
}


export function squash_inwards(painter) {
    return transform_painter(painter,
        make_vect(0, 0),
        make_vect(0.65, 0.35),
        make_vect(0.35, 0.65));
}

export function right_split(painter, n) {
    if (n === 0) {
        return painter;
    } else {
        const smaller = right_split(painter, n - 1);
        return beside(painter, below(smaller, smaller));
    }
}
export function corner_split(painter, n) {
    if (n === 0) {
        return painter;
    } else {
        const up = up_split(painter, n - 1);
        const right = right_split(painter, n - 1);
        const top_left = beside(up, up);
        const bottom_right = below(right, right);
        const corner = corner_split(painter, n - 1);
        return beside(below(painter, top_left),
            below(bottom_right, corner));
    }
}
export function up_split(painter, n) {
    if (n === 0) {
        return painter;
    }

    const smaller = up_split(painter, n - 1);

    return below(
        painter,
        beside(smaller, smaller)
    );
}
export function below(painter1, painter2) {
    const split_point = make_vect(0, 0.5);
    const paint_below = transform_painter(painter1,
        make_vect(0, 0),
        make_vect(1, 0),
        split_point)
    const paint_up = transform_painter(painter2,
        split_point,
        make_vect(1, 0.5),
        make_vect(0, 1))
    return frame => {
        paint_below(frame);
        paint_up(frame);
    };
}

export function below_alt(painter1, painter2) {
    return rotate90(beside(rotate270(painter1), rotate270(painter2)))
}

export function beside(painter1, painter2) {
    const split_point = make_vect(0.5, 0);
    const paint_left = transform_painter(painter1,
        make_vect(0, 0),
        split_point,
        make_vect(0, 1));
    const paint_right = transform_painter(painter2,
        split_point,
        make_vect(1, 0),
        make_vect(0.5, 1));
    return frame => {
        paint_left(frame);
        paint_right(frame);
    };
}

export function square_of_four(tl, tr, bl, br) {
    return painter => {
        const top = beside(tl(painter), tr(painter));
        const bottom = beside(bl(painter), br(painter));
        return below(bottom, top);
    };
}

function identity(painter) {
    return painter;
}
function flip_vert(painter) {
    return transform_painter(painter,
        make_vect(0, 1), // new origin
        make_vect(1, 1), // new end of edge1
        make_vect(0, 0)); // new end of edge2
}

export function square_limit(painter, n) {
    const quarter = corner_split(painter, n);
    const half = beside(flip_horiz(quarter), quarter);
    return below(flip_vert(half), half);
}
