import {
	QuantizerCelebi,
	Score
} from "./util/esm.js"
import argbFromImage from "./util/argbFromImage.js"
import printColor from "./util/printColor.js"
const g = document
const h = g.createElement ("div")
h.contentEditable = true
h.addEventListener ("input", async () => {
	for (const k of Score.score (QuantizerCelebi.quantize (await argbFromImage (h.querySelector ("img")), 128))) {
		printColor (k)
	}
})
g.body.appendChild (h)