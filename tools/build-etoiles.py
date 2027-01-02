"""Écrit univers/etoiles.js : les données que les étoiles dessinent sur les pages du portfolio (marketing.html).
Vues Rednote par jour (feuille « Données », réelles jusqu'au 13/02/2025), clients Maison Beauté (fichier nettoyé),
nuage Sephora (silhouette relevée sur la page Matrice Produits du dashboard, une étoile pour quatre produits).
Lancer : python3 tools/build-etoiles.py"""
import csv, json, math, random, statistics as st
from datetime import datetime
import openpyxl
from PIL import Image
random.seed(8)
ws = openpyxl.load_workbook('assets/Engoo_Excel/Engoo_XHS Dashboard_FR_261023_V1.xlsx', data_only=True)['Données']
vues = [r[1] for r in ws.iter_rows(min_row=5, values_only=True) if r[0] and r[0] <= datetime(2025, 2, 13)]
assert len(vues) == 136 and sum(vues[118:125]) == 3063 and sum(vues[111:118]) == 2048

R = list(csv.DictReader(open('assets/Python_Maison Beaute/data/clean/maison_beaute_clean_V1.csv')))
assert len(R) == 2058
clients = [[round(float(r['Income']) / 100), int(r['premium_spend'])] for r in R if r['income_outlier'] == 'False']
tranches = []
for b in ('T1', 'T2', 'T3', 'T4'):
    q = [r for r in R if r['income_band'] == b]
    tranches.append([round(st.median(float(r['Income']) for r in q) / 100), round(st.mean(int(r['premium_spend']) for r in q))])
canaux = [sum(r['channel_profile'] == c for r in R) for c in ('True Omni-Channel', 'Counter-First', 'Digital-First')]
camp = [sum(int(r[c]) for r in R) for c in ('AcceptedCmp1', 'AcceptedCmp2', 'AcceptedCmp3', 'AcceptedCmp4', 'AcceptedCmp5', 'Response')]

# Segments : couleur sur la capture, produits, avis médians, note moyenne (lus sur la même page)
im = Image.open('assets/PowerBI_Sephora/sephora-powerbi-2.webp').convert('RGB')
SEG = [((141, 110, 60), 2307, 416, 4.52), ((222, 200, 150), 1801, 30, 4.63), ((122, 62, 88), 1815, 419, 3.99), ((203, 160, 175), 2293, 24, 3.69)]
pix = [[] for _ in SEG]
for x in range(98, 545):
    for y in range(464, 700):
        c = im.getpixel((x, y))
        d = [sum((a - b) ** 2 for a, b in zip(c, s[0])) for s in SEG]
        k = d.index(min(d))
        if d[k] < 1500 and (k in (0, 2)) == (x > 309) and (k < 2) == (y < 508):
            pix[k].append((math.log10(1) + (x - 98) / 101.5, 5 - (y - 470) / 56.75))
sephora = []
for k, (_, n, med, note) in enumerate(SEG):
    pts = []
    while len(pts) < round(n / 4):
        a, v = random.choice(pix[k])
        if random.random() < math.exp(-((a - math.log10(med)) / .62) ** 2 / 2 - ((v - note) / .5) ** 2 / 2):
            pts.append([round(a * 100), min(500, round(v * 100))])
    sephora.append(pts)
    print('segment', k, len(pix[k]), 'pixels', len(pts), 'étoiles, note', round(st.mean(p[1] for p in pts) / 100, 2))
plat = lambda L: [v for p in L for v in p]
d = dict(vues=vues, clients=plat(clients), tranches=tranches, canaux=canaux, campagnes=camp, sephora=[plat(s) for s in sephora])
open('univers/etoiles.js', 'w').write('// Écrit par tools/build-etoiles.py, ne pas modifier à la main\nwindow.ETOILES=' + json.dumps(d, separators=(',', ':')) + '\n')
print(len(vues), len(clients), tranches, canaux, camp)
