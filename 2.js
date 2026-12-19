import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = prompt ()
let f
if (e === null) {
	f = Hct.from (Number (prompt ()), Number (prompt ()), Number (prompt ()))
}
else {
	f = Hct.fromInt (Number (e))
}
const m = 80 - 10 * Math.log2 (f.chroma)
printColor (f.toInt ())
f.hue += m
f.chroma /= 2
printColor (f.toInt ())
f.hue -= 2 * m
f.chroma /= 2
printColor (f.toInt ())