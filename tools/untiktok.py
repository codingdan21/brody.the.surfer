"""python tools/untiktok.py NAME : cancels the waiting (not yet published) TikTok hand-over of one film, nothing else."""
import json, sys
from pathlib import Path
import requests
sys.path.insert(0, str(Path(__file__).parent.parent))
from post import API, KEY
F = Path(__file__).parent.parent / "posted.json"
done = json.loads(F.read_text("utf-8")); name = sys.argv[1]
e = next(d for d in reversed(done) if d["name"] == name and d.get("tiktok_request"))
st = requests.get(f"{API}/uploadposts/status", headers=KEY, params={"request_id": e["tiktok_request"]}, timeout=60)
print("status:", st.status_code, st.text[:700]); s = st.json(); job = s.get("job_id")
jobs = requests.get(f"{API}/uploadposts/schedule", headers=KEY, timeout=60).json()
jobs = jobs if isinstance(jobs, list) else jobs.get("scheduled_posts") or jobs.get("jobs") or jobs.get("data") or []
for j in jobs: print("waiting:", {k: str(j.get(k))[:70] for k in ("job_id", "scheduled_date", "title", "platforms", "platform", "request_id")})
if s.get("status") == "completed" or not job: sys.exit("Already out or no job id: nothing cancelled.")
c = requests.delete(f"{API}/uploadposts/schedule/{job}", headers=KEY, timeout=60); print("cancel:", c.status_code, c.text[:300])
if not c.ok: sys.exit(1)
e.pop("tiktok"); e["tiktok_cancelled"] = e.pop("tiktok_request"); F.write_text(json.dumps(done, indent=1), "utf-8")
