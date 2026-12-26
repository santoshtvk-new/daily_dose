# Running DHRUV at /welcome/welcome/vedichero/

From this checkout run `python scripts/export_flask.py /path/to/myapp/static/vedichero`. Use the actual application static folder. Keep this directory dedicated to the game. The script updates matching files and leaves unrelated files alone. Re-run after pulling each update.

For upgrades from v0.8.1, change the view’s rewritten script name from `game.js` to `entrance.js`. This entry module loads both game modes.

Keep the existing page route and replace its view body. If the blueprint is already mounted at `/welcome/welcome`, keep its short `/vedichero/` route.

```python
from pathlib import Path
from flask import current_app, url_for

def vedichero():
    page = (Path(current_app.static_folder) / "vedichero" / "index.html").read_text(encoding="utf-8")
    for name in ("style.css", "entrance.js"):
        page = page.replace('"' + name + '?', '"' + url_for("static", filename="vedichero/" + name) + '?')
    return page
```

If your existing view already serves every game file at the route, copy the exported folder there and serve index.html unchanged. No template substitutions are needed in that layout. Avoid mounting the repository root as a file server.

Verify both portrait images and the moving hero. Check the Network tab after a hard refresh. The URL ending in `assets/poses.webp?v=080` must return a WebP image, not the HTML page. Module requests must return JavaScript. The audio file loads only after enabling sound. Keep the same origin to retain browser saves. Download a backup from Pause before switching domains.

Reference: [Flask static SPA pattern](https://flask.palletsprojects.com/en/stable/patterns/singlepageapplications/).
