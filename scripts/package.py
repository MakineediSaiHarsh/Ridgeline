"""Optional packaging helper. No build step is needed to use the site itself."""
from pathlib import Path
from html.parser import HTMLParser
import base64
import hashlib
import json
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT.parent / 'outputs'

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = 'src' if tag in ('script', 'img') else 'href' if tag == 'link' else None
        if key and key in attrs:
            self.paths.append(attrs[key])

html = (ROOT / 'index.html').read_text(encoding='utf-8')
parser = Assets()
parser.feed(html)
for reference in parser.paths:
    if not reference.startswith(('data:', 'https:', 'http:')):
        assert (ROOT / reference).is_file(), reference
css = (ROOT / 'styles.css').read_text(encoding='utf-8')
assert css.count('{') == css.count('}'), 'Unbalanced CSS blocks'
assert '350px minmax(0,1fr))' not in css, 'Malformed studio grid'

OUTPUT.mkdir(exist_ok=True)
mark = 'data:image/svg+xml;base64,' + base64.b64encode((ROOT / 'assets/mark.svg').read_bytes()).decode()
standalone = html.replace('href="./assets/mark.svg"', 'href="' + mark + '"').replace('src="./assets/mark.svg"', 'src="' + mark + '"')
standalone = standalone.replace('<link rel="stylesheet" href="./styles.css">', '<style>\n' + css + '\n</style>')
tour_css = (ROOT / 'tour.css').read_text(encoding='utf-8')
assert tour_css.count('{') == tour_css.count('}'), 'Unbalanced tour CSS blocks'
standalone = standalone.replace('<link rel="stylesheet" href="./tour.css">', '<style>\n' + tour_css + '\n</style>')
enhancements_css = (ROOT / 'enhancements.css').read_text(encoding='utf-8')
assert enhancements_css.count('{') == enhancements_css.count('}')
standalone = standalone.replace('<link rel="stylesheet" href="./enhancements.css">', '<style>\n' + enhancements_css + '\n</style>')
scripts = ('catalog.js', 'engine.js', 'brand-report.js', 'app.js', 'tour.js')
for name in scripts:
    standalone = standalone.replace('  <script defer src="./' + name + '"></script>\n', '')
inline = '\n'.join('<script>\n' + (ROOT / name).read_text(encoding='utf-8').replace('</script', '<\\/script') + '\n</script>' for name in scripts)
standalone = standalone.replace('</body>', inline + '\n</body>')
assert all('./'+name not in standalone for name in scripts)
assert all('./'+name not in standalone for name in ('styles.css','tour.css','enhancements.css'))
html_path = OUTPUT / 'Ridgeline_Evaluator_Ready.html'
html_path.write_text(standalone, encoding='utf-8')

zip_path = OUTPUT / 'Ridgeline_Evaluator_Ready_GitHub_Pages.zip'
files = [p for p in ROOT.rglob('*') if p.is_file() and '__pycache__' not in p.parts]
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as archive:
    for path in sorted(files):
        archive.write(path, path.relative_to(ROOT).as_posix())
with zipfile.ZipFile(zip_path) as archive:
    assert archive.testzip() is None
    assert 'index.html' in archive.namelist() and '.nojekyll' in archive.namelist()
    for path in files:
        assert archive.read(path.relative_to(ROOT).as_posix()) == path.read_bytes()
for path in (zip_path, html_path):
    print(json.dumps({'path': str(path), 'bytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()}))
print('Validated local references, CSS block balance, standalone inlining and ZIP integrity.')
