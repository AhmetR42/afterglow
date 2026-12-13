"""Release helper: python3 scripts/bump.py 1.18

Sets the version everywhere it is shown (portfolio.js, index.html, privacy.html, README),
renames the offline cache in sw.js, and stamps ?v=<version> on every script and stylesheet
in index.html, so phones never mix this release's page with last release's files.
The CHANGELOG.md section is still written by hand."""
import re, sys, pathlib

ver = sys.argv[1]
root = pathlib.Path(__file__).resolve().parent.parent

def edit(name, pairs):
    p = root / name
    s = p.read_text()
    for pat, rep in pairs:
        s, n = re.subn(pat, rep, s)
        if not n:
            sys.exit(f'{name}: nothing matched {pat}')
    p.write_text(s)

edit('assets/portfolio.js', [(r"VERSION='[0-9.]+'", f"VERSION='{ver}'")])
edit('index.html', [(r'data-ver>v[0-9.]+', f'data-ver>v{ver}'),
                    (r'((?:src|href)="assets/[a-z0-9-]+\.(?:js|css))(?:\?v=[0-9.]+)?"', rf'\1?v={ver}"')])
edit('privacy.html', [(r'Afterglow v[0-9.]+', f'Afterglow v{ver}')])
edit('README.md', [(r'\*\*Version:\*\* v[0-9.]+', f'**Version:** v{ver}')])
edit('sw.js', [(r"CACHE='afterglow-[0-9.]+'", f"CACHE='afterglow-{ver}'")])
print('version', ver)
