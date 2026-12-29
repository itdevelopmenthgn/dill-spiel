# Baut aus den Teilen eine einzige HTML-Datei: python3 -I bauen.py
import base64, json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
lies = lambda n: open(os.path.join(H, n), encoding='utf-8').read()
bild = {f[:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(H, 'texturen', f), 'rb').read()).decode()
        for f in sorted(os.listdir(os.path.join(H, 'texturen'))) if f.endswith('.jpg')}
foto = {f[:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(H, 'fotos', f), 'rb').read()).decode()
        for f in sorted(os.listdir(os.path.join(H, 'fotos'))) if f.endswith('.jpg')}
js = lies('1_kern.js').replace("'use strict';", "'use strict';\nconst BILD=" + json.dumps(bild) + ';\nconst FOTO=' + json.dumps(foto) + ';', 1)
js += ''.join('\n' + lies(n) for n in ['2_dill.js', '2b_frisch.js', '3_orte.js', '3b_anfang.js', '3c_gelb.js', '3d_koffer.js', '3e_dorf.js', '3f_see.js', '4_haus.js', '4b_doener.js', '4c_urlaub.js', '5_spiel.js'])
open(os.path.join(H, 'alles.js'), 'w', encoding='utf-8').write(js)
s = lies('seite.html')
for k, v in [('/*DREI*/', lies('three.min.js')), ('/*SPIEL*/', js)]:
    assert s.count(k) == 1 and '</script' not in v
    s = s.replace(k, v)
z = os.path.join(H, '..', 'Dill-Spiel.html')
open(z, 'w', encoding='utf-8').write(s)
print('Größe %.2f MB' % (len(s.encode()) / 1e6))
