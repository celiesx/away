# Builds the desk and the chat app from the files in dev/.
#   python3 dev/build.py          -> writes dev/out/preview-desktop.html + dev/out/app.html (for testing)
#   python3 dev/build.py deploy   -> also writes ../index.html and ../app.html (the live site), then git push yourself
import base64, json, os, sys, time
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, 'assets'); OUT = os.path.join(D, 'out'); os.makedirs(OUT, exist_ok=True)
b64 = lambda p, m: 'data:' + m + ';base64,' + base64.b64encode(open(p, 'rb').read()).decode()
ic = lambda n: os.path.join(A, 'ic', n)
try:
    from PIL import Image
    c = Image.open(ic('cursor.png')); c.resize((c.width * 2, c.height * 2), Image.NEAREST).save(ic('cursor2.png'))
except Exception:
    pass
NAMES = ['filesico','compact','wmpico','dmbub','mouse98','jbox','phonegloss','envopen','xptri','xpmin','xpmax','xpx','envheart','pinkpc','blogwin','redcall','flippink','rotary','flipskin','balcony','wa_skin','alarm','disp98','note98','paint98','hourglass','cal98','moonmon','flowerfolder','blogico','computer','cd','trash','calendar','memo','folder','folder_open','mbg','mbgo','mbgf','mbgof','logsico','setgear','camico','frogcat','hand','profico','rainico','flipopen','flipshut','wx_umb','wx_storm','wx_sunrain','wx_moon','wx_rain','wx_sun','nokiaskin','nokiahome','stopwatch','wx_sun2','wx_cloud','wx_suncloud','thumbdn','msgs','gojo','gojoico','redphone','cur_arrow','cur_hand','cur_grab','cur_zoom','phone','handset','cursor2','cursor']
EXT = {k: b64(ic(k + '.png'), 'image/png') for k in NAMES}
EXT['cozy'] = b64(ic('cozy.gif'), 'image/gif'); EXT['play'] = b64(ic('play.png'), 'image/png'); EXT['pause'] = b64(ic('pause.png'), 'image/png')
EXT['barrow'] = b64(ic('barrow.png'), 'image/png'); EXT['games'] = b64(ic('games.png'), 'image/png'); EXT['msg'] = b64(ic('msg.png'), 'image/png')
EXT['fan'] = b64(ic('fan.gif'), 'image/gif'); EXT['fanStill'] = b64(ic('fan_still.png'), 'image/png'); EXT['gameroom'] = b64(ic('gameroom.gif'), 'image/gif')
EXT['rain'] = b64(ic('rain.gif'), 'image/gif'); EXT['room'] = b64(ic('room.gif'), 'image/gif')
PT = {k: b64(os.path.join(A, 'pt', k + '.png'), 'image/png') for k in ['freesel','select','eraser','fill','picker','zoom','pencil','brush','spray','text','line','curve','rect','poly','ellipse','rrect']}
t = open(os.path.join(D, 'desk.tpl.html')).read()
icon = open(os.path.join(A, 'icon.b64')).read(); inner = base64.b64encode(open(os.path.join(A, 'site-inner.html'), 'rb').read()).decode()
t = t.replace('<script>\n/* ---------- pixel icons', '<script>const APPICON="data:image/png;base64,' + icon + '",INNER="' + inner + '",EXT=' + json.dumps(EXT) + ',PT=' + json.dumps(PT) + ',MEPFP="data:image/jpeg;base64,' + open(os.path.join(A, 'me.b64')).read().strip() + '";</script>\n<script>\n/* ---------- pixel icons', 1)
open(os.path.join(OUT, 'preview-desktop.html'), 'w').write(t)
app = open(os.path.join(D, 'app.src.html')).read()
open(os.path.join(OUT, 'app.html'), 'w').write(app.replace('__BUILD__', '999'))
print('built', len(t))
if len(sys.argv) > 1 and sys.argv[1] == 'deploy':
    n = str(int(time.time())); g = open(os.path.join(D, 'gate.html')).read().replace('src="r2.js"', 'src="r2.js?v=' + n + '"')
    i = t.index('<body'); j = t.index('>', i) + 1
    open(os.path.join(D, '..', 'index.html'), 'w').write(t[:j] + '<script>window.DESKBUILD=' + n + '</script>' + g + t[j:])
    open(os.path.join(D, '..', 'app.html'), 'w').write(app.replace('__BUILD__', n))
    print('wrote ../index.html and ../app.html, build', n)
