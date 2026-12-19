import fs from "node:fs";
import { make_frame, make_vect, xcor_vect, ycor_vect } from "./data.js";

/* svg painter backend */
const STROKE = "#800080";
const WIDTH = 600;
const HEIGHT = 600;
const STROKE_WIDTH = 1;

export const svg_frame = make_frame(
    make_vect(0, HEIGHT),
    make_vect(WIDTH, 0),
    make_vect(0, -HEIGHT)
);

const elements = [];
export function draw_line(start, end) {
    const x1 = xcor_vect(start);
    const y1 = ycor_vect(start);

    const x2 = xcor_vect(end);
    const y2 = ycor_vect(end);


    elements.push(
        `<line x1="${x1}" y1="${y1}" ` +
        `x2="${x2}" y2="${y2}" ` +
        `stroke="${STROKE}" stroke-width="${STROKE_WIDTH}" />`
    );

}

export function save_svg(filename) {
    const svg = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="${WIDTH}"
                height="${HEIGHT}"
                viewBox="0 0 ${WIDTH} ${HEIGHT}">
                ${elements.join("\n")}
            </svg>`;

    fs.writeFileSync(filename, svg);
}