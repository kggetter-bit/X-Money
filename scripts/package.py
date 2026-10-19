"""Build a source+standalone handoff without private data or dependencies."""
from pathlib import Path
import zipfile
root=Path(__file__).resolve().parents[1]
target=root.parent/'X-Money-App.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as z:
 for p in root.rglob('*'):
  if not p.is_file():continue
  rel=p.relative_to(root)
  if any(part in ('node_modules','.git','.firebase') for part in rel.parts):continue
  if (p.name.startswith('.env') and p.name!='.env.example') or p.name.endswith(('.log','.xlsx','.ics')) or p.name.startswith('service-account'):continue
  z.write(p,str(Path('x-money')/rel))
with zipfile.ZipFile(target) as z:
 for required in ['.env.example','functions/package-lock.json','.github/workflows/firebase-hosting.yml','X-Money-standalone.html','START-HERE.md']:
  assert 'x-money/'+required in z.namelist(),required
print(target)
