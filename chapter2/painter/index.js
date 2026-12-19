import { save_svg, svg_frame } from "./backend.js";
import { below, below_alt, flip_horiz, rotate180, rotate270, square_limit } from "./operations.js";
import { house_painter, x_painter } from "./painters.js";


const x = house_painter();
square_limit(x, 6)(svg_frame);
//outline_painter()(svg_frame);
//right_split(outline_painter())(svg_frame);
//diamond_painter()(svg_frame);
//wave_painter()(svg_frame)

save_svg("painter.svg");