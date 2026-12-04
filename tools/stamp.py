"""Version-stamp page scripts and styles so browsers never mix old and new files.
Run from the site root before every push:  python3 tools/stamp.py"""
import re, pathlib, datetime
v = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
n = 0
for p in list(pathlib.Path(".").glob("*.html")) + list(pathlib.Path("js").glob("*.js")):
    t = p.read_text(encoding="utf-8")
    u = re.sub(r"(\.(?:js|css))\?v=\d+", rf"\1?v={v}", t)
    if u != t:
        p.write_text(u, encoding="utf-8"); n += 1
print(f"stamped {n} files with v={v}")
