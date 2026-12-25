"""What Upload-Post knows about our connections: names, abilities, dates. No keys or tokens. Runs on GitHub (igaudio.yml, word "connection")."""
import json, requests
from post import API, KEY
d = requests.get(f"{API}/uploadposts/users", headers=KEY, timeout=60).json()
SAFE = ("username", "handle", "display_name", "capabilities", "connection", "connection_type", "connected_at", "created_at", "updated_at", "reauth_required", "account_type", "auth_type", "provider", "login_type", "status", "needs_reconnect", "reconnect_required", "api", "version")
for p in d.get("profiles", []):
    print("== profile", p.get("username"), {k: p.get(k) for k in ("created_at", "updated_at") if p.get(k)})
    for k, a in (p.get("social_accounts") or {}).items():
        if a: print("  ", k, json.dumps({x: a[x] for x in SAFE if x in a}) if isinstance(a, dict) else "connected", "| other fields:", sorted(set(a) - set(SAFE)) if isinstance(a, dict) else "")
