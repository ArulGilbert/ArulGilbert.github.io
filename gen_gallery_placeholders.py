from PIL import Image, ImageDraw, ImageFont

def make_placeholder(path, label, icon_lines, bg_top, bg_bottom):
    W, H = 800, 600
    img = Image.new("RGB", (W, H), bg_top)
    draw = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        r = int(bg_top[0] + (bg_bottom[0]-bg_top[0])*t)
        g = int(bg_top[1] + (bg_bottom[1]-bg_top[1])*t)
        b = int(bg_top[2] + (bg_bottom[2]-bg_top[2])*t)
        draw.line([(0,y),(W,y)], fill=(r,g,b))

    # dashed border to signal "placeholder"
    dash = 14
    gap = 10
    margin = 24
    x0, y0, x1, y1 = margin, margin, W-margin, H-margin
    x = x0
    while x < x1:
        draw.line([(x, y0), (min(x+dash, x1), y0)], fill=(139,124,246), width=3)
        draw.line([(x, y1), (min(x+dash, x1), y1)], fill=(139,124,246), width=3)
        x += dash+gap
    y = y0
    while y < y1:
        draw.line([(x0, y), (x0, min(y+dash, y1))], fill=(139,124,246), width=3)
        draw.line([(x1, y), (x1, min(y+dash, y1))], fill=(139,124,246), width=3)
        y += dash+gap

    try:
        font_big = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 40)
        font_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
    except Exception:
        font_big = ImageFont.load_default()
        font_small = ImageFont.load_default()

    text = label
    bbox = draw.textbbox((0,0), text, font=font_big)
    tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
    draw.text(((W-tw)/2, H/2 - th - 10), text, font=font_big, fill=(230, 228, 245))

    sub = "Swap this file in public/gallery/"
    bbox2 = draw.textbbox((0,0), sub, font=font_small)
    tw2 = bbox2[2]-bbox2[0]
    draw.text(((W-tw2)/2, H/2 + 20), sub, font=font_small, fill=(150, 148, 175))

    img.save(path)
    print("saved", path)

make_placeholder("/home/claude/work/public/gallery/placeholder-photo.png", "Photography", [], (18,18,34), (30,20,52))
make_placeholder("/home/claude/work/public/gallery/placeholder-sketch.png", "Sketching", [], (18,18,34), (30,20,52))
