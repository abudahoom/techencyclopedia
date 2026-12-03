#!/usr/bin/env python3
"""Collect annual, consolidated USD revenue from SEC EDGAR Company Facts."""
import concurrent.futures, csv, datetime as dt, http.client, json, pathlib, time, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
DETAILS = ROOT / 'research' / 'details.json'
CUTOFF = dt.date.today().isoformat()
TAGS = ('RevenueFromContractWithCustomerExcludingAssessedTax',
        'SalesRevenueNet', 'Revenues', 'RevenueFromContractWithCustomerIncludingAssessedTax')
UA = 'FirmIndex public research (https://github.com/abudahoom/techencyclopedia/issues)'
ONCE = dt.timedelta(days=1)

def report(cik, accession):
    return f'https://www.sec.gov/Archives/edgar/data/{int(cik)}/{accession.replace("-", "")}/{accession}-index.htm'

def comparable(values):
    """Keep one fact per fiscal year and suppress abnormal fiscal transition periods."""
    chosen = {}
    for row in values:
        if not ('start' in row and 'end' in row and 'accn' in row and 'filed' in row):
            continue
        if row['form'] not in ('10-K', '10-K/A', '20-F', '20-F/A', '40-F', '40-F/A'):
            continue
        if row['filed'] > CUTOFF or row['end'] > CUTOFF or row['end'] < '2020-07-01' or row['val'] <= 0:
            continue
        begin, end = dt.date.fromisoformat(row['start']), dt.date.fromisoformat(row['end'])
        if not 350 <= (end - begin + ONCE).days <= 380:
            continue
        if row['end'] not in chosen or chosen[row['end']]['filed'] < row['filed']:
            chosen[row['end']] = row
    # A one-day/weekly fiscal year end shift is fine. Different reporting restatements
    # sometimes use different endpoints for one fiscal year; do not double chart them.
    results = []
    for r in sorted(chosen.values(), key=lambda x: x['end']):
        if results and (dt.date.fromisoformat(r['end']) - dt.date.fromisoformat(results[-1]['end'])).days < 300:
            if r['filed'] > results[-1]['filed']:
                results[-1] = r
        else:
            results.append(r)
    return results[-6:]

def one(task):
    slug, cik = task
    url = f'https://data.sec.gov/api/xbrl/companyfacts/CIK{int(cik):010d}.json'
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json'})
            with urllib.request.urlopen(req, timeout=20) as source:
                data = json.load(source)
            break
        except (TimeoutError, urllib.error.URLError, http.client.HTTPException, ValueError) as error:
            if attempt:
                return slug, None, str(error)
            time.sleep(1.5)
    gaap = data['facts'].get('us-gaap', {})
    candidates = [(i, tag, comparable(gaap.get(tag, {}).get('units', {}).get('USD', [])))
                  for i, tag in enumerate(TAGS)]
    candidates = [(i, tag, series) for i, tag, series in candidates if len(series) >= 2]
    if not candidates:
        return slug, None, 'No comparable USD annual revenue under the supported tags'
    _, tag, series = max(candidates, key=lambda p: (p[2][-1]['end'], len(p[2]), -p[0]))
    return slug, {
        'revenue': [[r['end'], round(r['val'] / 1e9, 7)] for r in series],
        'revenueSource': url,
        'revenueSources': {r['end']: report(cik, r['accn']) for r in series},
        'revenueMethod': 'SEC EDGAR Company Facts · us-gaap:' + tag,
    }, None

details = json.loads(DETAILS.read_text())
with (ROOT / 'research' / 'companies.tsv').open() as f:
    tasks = [(r[0], r[11]) for r in csv.reader(f, delimiter='\t') if len(r) > 11 and r[11].isdigit()]
# At most four concurrent requests, comfortably below SEC fair-access guidelines.
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    saved = 0
    for slug, result, error in pool.map(one, tasks):
        if error:
            print(f'{slug}: {error}')
            continue
        row = details.setdefault(slug, {})
        if not row.get('revenue') or row.get('revenueMethod', '').startswith('SEC EDGAR'):
            row.update(result)
            saved += 1
DETAILS.write_text(json.dumps(details, indent=2, ensure_ascii=False) + '\n')
print(f'Saved or refreshed {saved} series from {len(tasks)} candidates')
