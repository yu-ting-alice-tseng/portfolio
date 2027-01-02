"""Page Data : images du soir, tirées de celles de la page marketing (univers/) et écrites dans univers/data/.
Usage : python3 tools/build-data-soir.py"""
import numpy as np
from pathlib import Path
from PIL import Image
U = Path(__file__).resolve().parent.parent / 'univers'
c = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255

def teinte(nom, t):
    """Ville et Voie lactée : teinte du crépuscule, la dorure du dôme reste intacte."""
    a = np.asarray(Image.open(U / f'{nom}.webp').convert('RGBA')).astype(float) / 255
    k, L = a[..., :3], (a[..., :3] * [.3, .59, .11]).sum(-1, keepdims=True)
    or_ = np.clip((k[..., :1] - k[..., 2:3] - .015) * 14, 0, 1)
    a[..., :3] = np.clip(k * or_ + L * np.array(t) * (1 - or_), 0, 1)
    Image.fromarray((a * 255).round().astype('uint8')).save(U / 'data' / f'{nom}.webp', quality=84)

def soir(nom, ciel, sol, ombre, garde=0, g=1.0):
    """Paysages : la lumière de la photo est rejouée entre une ombre et un dégradé vertical [(hauteur, couleur)]."""
    im = np.asarray(Image.open(U / 'descente' / f'{nom}.webp').convert('RGB')).astype(float) / 255
    L = (im * [.3, .59, .11]).sum(-1, keepdims=True) ** g
    y = np.linspace(0, 1, im.shape[0])
    pts = ciel + sol
    haut = np.stack([np.interp(y, [p[0] for p in pts], [c(p[1])[i] for p in pts]) for i in range(3)], -1)[:, None]
    o = c(ombre) + (haut - c(ombre)) * np.clip(L * 1.08, 0, 1)
    if garde:  # la dorure du dôme
        k = np.clip((im[..., :1] - im[..., 2:3] - .32) * 6, 0, 1); o = o * (1 - k) + im * k
    Image.fromarray((np.clip(o, 0, 1) * 255).round().astype('uint8')).save(U / 'data/descente' / f'{nom}.webp', quality=84)

teinte('ville-nuit', (.92, .92, 1.22)); teinte('voie', (1.15, .92, .86))
soir('orbite', [(0, '#dfe6ff')], [(1, '#f0cdb8')], '#060914')
soir('strato', [(0, '#5d74c8'), (.6, '#8f86c0'), (.78, '#ffb98c')], [(1, '#c67c68')], '#070b1c')
soir('nuages', [(0, '#3f4678'), (.28, '#9c6a80'), (.44, '#ffb583')], [(.52, '#b87672'), (1, '#6a4a68')], '#171530')
soir('survol', [(0, '#3a3a68'), (.3, '#8a5c74'), (.46, '#e59a78')], [(.56, '#a06c74'), (1, '#57466e')], '#15152e')
soir('toits', [(0, '#1c2348'), (.3, '#4c3f66'), (.5, '#d98d72')], [(.62, '#9b7488'), (1, '#5d5682')], '#0b0f24', 1, 1.15)
