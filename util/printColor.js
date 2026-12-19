export default function aa (ab) {
	const b = document
	const c = "span"
	const d = b.createElement (c)
	const e = b.createElement (c)
	const f = "#" + ab.toString (16).slice (2)
	const g = b.body
	d.innerHTML = "\u00a0".repeat (5)
	d.style.backgroundColor = f
	e.innerHTML = " " + f
	g.appendChild (d)
	g.appendChild (e)
	g.appendChild (b.createElement ("br"))
}