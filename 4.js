import {
	Hct
} from "./util/esm.js"
import printColor from "./util/printColor.js"
const e = Number (prompt ())
const f = Number (prompt ())
for (let g = 0; g <= 100; g += 10) {
	printColor (Hct.from (e, f, g).toInt ())
}