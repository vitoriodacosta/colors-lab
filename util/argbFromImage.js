export default async function aa (ab) {
	return await new Promise ((b) => {
		ab.onload = () => {
			const d = document.createElement ("canvas")
			const e = d.getContext ("2d")
			const f = 64
			const g = 0
			const h = []
			d.height = f
			d.width = f
			e.drawImage (ab, g, g, f, f)
			const l = e.getImageData (g, g, f, f).data
			for (let m = g; m < 16384; m += 4) {
				h.push (l [m + 3] << 24 | l [m] << 16 | l [m + 1] << 8 | l [m + 2])
			}
			b (h)
		}
	})
}