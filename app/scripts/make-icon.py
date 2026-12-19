import os
from PIL import Image, ImageDraw
os.makedirs('assets', exist_ok=True)
for name, size in [('icon.png',1024),('adaptive-icon.png',1024),('splash.png',1024)]:
    img = Image.new('RGB',(size,size),(22,32,43)); d = ImageDraw.Draw(img); s = size/100
    # snow ground + trench + flag
    d.rectangle([0,62*s,size,size], fill=(230,238,243))
    d.rectangle([12*s,66*s,88*s,76*s], fill=(110,86,56))
    d.rectangle([12*s,69*s,88*s,74*s], fill=(76,58,36))
    d.rectangle([48*s,18*s,52*s,66*s], fill=(93,74,16))
    d.polygon([(52*s,18*s),(84*s,28*s),(52*s,38*s)], fill=(255,215,106))
    for x,y in [(20,24),(78,50),(30,48),(88,16)]:
        d.ellipse([(x-3)*s,(y-3)*s,(x+3)*s,(y+3)*s], fill=(255,255,255))
    img.save('assets/'+name)
print('icons ok')
