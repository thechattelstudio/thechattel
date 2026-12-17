"""Copy dist/ to a folder with relative links, for the Claude artifact preview."""
import os, re, shutil, sys
src, out = 'dist', sys.argv[1]
shutil.rmtree(out, ignore_errors=True); shutil.copytree(src, out)
shutil.rmtree(os.path.join(out, 'admin'), ignore_errors=True)
for f in ('rss.xml',):
    if os.path.exists(os.path.join(out, f)): os.remove(os.path.join(out, f))
os.rename(os.path.join(out, '_astro'), os.path.join(out, 'assets'))
for d, _, fs in os.walk(out):
    for f in fs:
        if not f.endswith(('.html', '.css')): continue
        p = os.path.join(d, f); rel = os.path.relpath(out, d); pre = '' if rel == '.' else rel + '/'
        s = open(p).read().replace('/_astro/', '/assets/')
        def fix(m):
            path, _, q = m.group(2).partition('?'); path = path.lstrip('/')
            if path == '' or path.endswith('/'): path += 'index.html'
            return f'{m.group(1)}="{pre}{path}{"?" + q if q else ""}"'
        s = re.sub(r'(href|src|action)="(/(?!/)[^"]*)"', fix, s)
        open(p, 'w').write(s)
