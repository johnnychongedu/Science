#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 assets/style.css 與 assets/app.js 嵌入 index.html。
改完樣式或程式後，在本資料夾執行：python3 組裝單檔.py
單檔 index.html 可在電腦、iPad、iPhone 用瀏覽器或「檔案」App 開啟，不必連網。
不要改科學模型或畫法。
"""
from pathlib import Path
import re

root = Path(__file__).resolve().parent
html_path = root / "index.html"
css = (root / "assets" / "style.css").read_text(encoding="utf-8")
js = (root / "assets" / "app.js").read_text(encoding="utf-8")
html = html_path.read_text(encoding="utf-8")
html = re.sub(r"\n?  <style id=\"app-css\">.*?</style>\n?", "\n", html, flags=re.S)
html = re.sub(r"\n?  <script id=\"app-js\">.*?</script>\n?", "\n", html, flags=re.S)
html = html.replace('  <link rel="stylesheet" href="assets/style.css">\n', "")
html = html.replace('  <script src="assets/app.js"></script>\n', "")
if "</title>" not in html or "</body>" not in html:
    raise SystemExit("index.html 結構不完整，無法組裝。")
html = html.replace("</title>\n", "</title>\n  <style id=\"app-css\">\n" + css.rstrip() + "\n  </style>\n", 1)
html = html.replace("</body>", "  <script id=\"app-js\">\n" + js.rstrip() + "\n  </script>\n</body>", 1)
html_path.write_text(html, encoding="utf-8")
print("已更新", html_path)
