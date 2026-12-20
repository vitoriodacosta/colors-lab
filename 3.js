import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = prompt ()
const f = e !== null ? Hct.fromInt (Number (e)) : Hct.from (Number (prompt ()), Number (prompt ()), Number (prompt ()))
const g = 10
for (let h = 0; h < 100; h += g) {
	printColor (Hct.from (f.hue, f.chroma, f.tone % g + h).toInt ())
}