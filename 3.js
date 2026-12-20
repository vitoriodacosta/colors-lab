import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = Hct.fromInt (Number (prompt ()))
const f = 10
for (let g = 0; g < 100; g += f) {
	printColor (Hct.from (e.hue, e.chroma, e.tone % f + g).toInt ())
}