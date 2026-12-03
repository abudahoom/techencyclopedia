#!/usr/bin/env python3
"""Refresh public-domain Wikimedia readership observations for the committed catalog."""
import concurrent.futures, datetime, json, pathlib, sys, urllib.error, urllib.parse, urllib.request
ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "research" / "pageviews.json"
START = "20231201"
utc = datetime.datetime.now(datetime.timezone.utc).date()
default_end = (utc.replace(day=1) - datetime.timedelta(days=1)).strftime("%Y%m%d")
end = sys.argv[1] if len(sys.argv) > 1 else default_end
template = "https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/{}/monthly/{}/{}"
previous = json.loads(OUT.read_text()) if OUT.exists() else {}
tasks = [line.split("\t") for line in (ROOT / "research" / "companies.tsv").read_text().splitlines() if line]
def run(fields):
    slug, title = fields[0], fields[8]
    if not title:
        return slug, None
    url = template.format(urllib.parse.quote(title,safe=""), START, end)
    old = previous.get(slug, {})
    if old.get("source") == url and old.get("observations"):
        return slug, {**old, "article": title.replace("_", " ")}
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Tech Encyclopedia FirmIndex (https://github.com/abudahoom/techencyclopedia)"})
        with urllib.request.urlopen(req, timeout=12) as response:
            items = json.load(response)["items"]
        observations = [[x["timestamp"][:4]+"-"+x["timestamp"][4:6]+"-01", x["views"]] for x in items if x["access"]=="all-access"]
        return slug, {"source":url, "article":title.replace("_", " "), "observations":observations}
    except Exception as err:
        print(f"{slug}: {err}", file=sys.stderr)
        return slug, previous.get(slug)
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
    output = {k:v for k,v in pool.map(run, tasks) if v and v.get("observations")}
if not output:
    raise SystemExit("No data retrieved; previous snapshot left untouched")
OUT.write_text(json.dumps(output, separators=(",",":"), ensure_ascii=False)+"\n")
print(f"Saved Wikimedia observations for {len(output)} of {len(tasks)} profiles")
