"""Run from a clean checkout. No network or npm dependencies required."""
from pathlib import Path
import json
import re
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from export_flask import export, ROOT

def check(*args):
    subprocess.run(args, cwd=ROOT, check=True)

def package(name, paths):
    with ZipFile(ROOT/'build'/name,'w') as archive:
        for key,path in sorted(paths):
            info=ZipInfo(key)
            info.external_attr=0o100644 << 16
            archive.writestr(info,path.read_bytes(),compress_type=ZIP_DEFLATED)

def release():
    for p in sorted(ROOT.glob('*.js')):
        check('node','--check',str(p))
    check('node','--test',*sorted(str(p) for p in (ROOT/'tests').glob('*.test.mjs')))
    (ROOT/'build').mkdir(exist_ok=True)
    with TemporaryDirectory() as tmp:
        out=Path(tmp)
        export(out)
        files={p.relative_to(out).as_posix():p for p in out.rglob('*') if p.is_file()}
        worker=files['guardian-worker.js'].read_text()
        inventory=json.loads(re.search(r'const files=(\[.*\])',worker)[1])
        assert set(inventory)==set(files)-{'guardian-worker.js'}, 'Refresh offline inventory'
        assert sum(p.stat().st_size for p in files.values())<8*1024*1024
        for name in ['design.html','index.html']:
            for url in re.findall(r'(?:src|href)="([^"]+)"',files[name].read_text()):
                if not url.startswith(('https://','#','data:')):
                    assert url.split('?')[0].removeprefix('./') in files, url
        assert 'preview.html' not in files
        package('guardian-static.zip',files.items())
    tracked=subprocess.check_output(['git','ls-files','-z'],cwd=ROOT).decode().split(chr(0))
    package('guardian-source.zip',[(name,ROOT/name) for name in tracked if name])
    print('Release checks passed. See build/ for static and source packages.')

if __name__=='__main__':
    release()
