import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = prompt ()
const f = e !== null ? Hct.fromInt (Number (e)) : Hct.from (Number (prompt ()), Number (prompt ()), Number (prompt ()))
const g = f.hue
const h = f.chroma
const i = 80 - 10 * Math.log2 (h)
const j = f.tone
printColor (f.toInt ())
printColor (Hct.from (g + i, h / 2, j).toInt ())
printColor (Hct.from (g - i, h / 4, j).toInt ())