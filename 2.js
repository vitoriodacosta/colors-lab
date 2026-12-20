import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = Hct.fromInt (Number (prompt ()))
const f = e.hue
const g = e.chroma
const h = 80 - 10 * Math.log2 (g)
const i = e.tone
printColor (e.toInt ())
printColor (Hct.from (f + h, g / 2, i).toInt ())
printColor (Hct.from (f - h, g / 4, i).toInt ())