# Draws neutral illustrated placeholder portraits (not real people).
import pathlib
out = pathlib.Path(__file__).parent / "public/images/team-members"
skins = ["#f1c9a5","#e0ac84","#c68a62","#9c6644","#f5d5b8","#b97a50"]
hairs = ["#1c1a22","#3a2a22","#5a3d2b","#24232c"]
cloth = ["#3a4391","#c2000b","#8c94c8","#2b7a78","#b9bed8","#7a4b8f","#d08a2e"]
def svg(i):
    s, h, c = skins[i % 6], hairs[(i // 2) % 4], cloth[(i * 3) % 7]
    style = i % 4
    back = front = ""
    if style == 0:   # short hair
        front = f'<path d="M135 178c-6-66 24-98 66-98s72 30 64 98c-10-34-22-48-34-54-26 16-62 20-86 16-6 10-8 22-10 38z" fill="{h}"/>'
    elif style == 1: # long hair
        back = f'<path d="M118 300c-4-60 0-222 82-222s86 162 82 222z" fill="{h}"/>'
        front = f'<path d="M138 170c4-50 28-72 62-72s58 22 62 72c-34-6-62-22-76-44-10 20-28 36-48 44z" fill="{h}"/>'
    elif style == 2: # headscarf
        back = f'<path d="M112 320c14-50 12-120 20-160 6-50 34-82 68-82s62 32 68 82c8 40 6 110 20 160z" fill="{cloth[(i*5+2)%7]}"/>'
        front = f'<path d="M138 182c-2-52 24-80 62-80s64 28 62 80c-6-38-26-60-62-60s-56 22-62 60z" fill="{cloth[(i*5+2)%7]}"/>'
    else:            # curly
        front = "".join(f'<circle cx="{x}" cy="{y}" r="24" fill="{h}"/>' for x,y in [(146,142),(166,112),(200,100),(234,112),(254,142)])
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">'
      f'<rect width="400" height="400" fill="#20265a"/><circle cx="200" cy="170" r="150" fill="#2b3272"/>{back}'
      f'<path d="M62 400c6-86 66-122 138-122s132 36 138 122z" fill="{c}"/>'
      f'<path d="M174 232h52v54c-14 18-38 18-52 0z" fill="{s}"/>'
      f'<ellipse cx="200" cy="180" rx="64" ry="76" fill="{s}"/>{front}</svg>')
teams = ["web","ai","cyber","flutter","game","robotics","media","management"]
ids = [f"{t}-{'leader' if n == 0 else f'member-{n}'}" for t in teams for n in range(7)] + [f"admin-{n}" for n in range(1,4)]
for i, name in enumerate(ids):
    (out / f"{name}.svg").write_text(svg(i + i // 7))
(out.parent / "projects/placeholder.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#171b45"/><g fill="none" stroke="#3a4391" stroke-width="3"><circle cx="320" cy="180" r="60"/><circle cx="320" cy="180" r="100"/><circle cx="320" cy="180" r="140"/></g><circle cx="320" cy="40" r="9" fill="#c2000b"/></svg>')
