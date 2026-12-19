import { save_svg } from "./painter/backend";
import { house_painter } from "./painter/painters";


const x = house_painter();
x(svg_frame);
//outline_painter()(svg_frame);
//right_split(outline_painter())(svg_frame);
//diamond_painter()(svg_frame);
//wave_painter()(svg_frame)

save_svg("painter.svg");