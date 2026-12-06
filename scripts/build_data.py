"""Builds the droid and path data files from ONE spreadsheet export.

Input : the newest csv-imports/droid-data-YYYYMMDD.csv
Output: data/droids.js       (window.BASE_DROIDS)
        data/paths_data.js   (window.PATHS_DATA)

The CSV columns are read by header name, so extra columns are ignored and
column order doesn't matter. Needed headers: Droid Name, Default, Gold, Diamond,
Rainbow, Beskar, Galactic, Stellar, Kyber, Class, Rarity.
Problems are printed as warnings (yellow notes in the GitHub Actions summary).
"""
import glob
import json
import os
import re

import pandas as pd

VARIANTS = ["Default", "Gold", "Diamond", "Rainbow", "Beskar", "Galactic", "Stellar", "Kyber"]
CLASSES = {"Worker", "Battle", "Astromech", "Protocol"}
RARITIES = {"Common", "Rare", "Epic", "Legendary", "Mythic", "Iconic"}
NAME_COLUMNS = ("Droid Name", "Droid Blueprint Name")
TOKEN_RE = re.compile(r"^\s*(\d+)-SRB([1-6])\s*$")
PATHS, REBIRTHS, DROIDS_PER_REBIRTH = 6, 50, 3

warnings = []


def warn(msg):
    warnings.append(msg)
    if os.environ.get("GITHUB_ACTIONS"):
        print("::warning::" + msg)
    else:
        print("WARNING: " + msg)


def pick_latest_csv(import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, "droid-data-*.csv")))
    if not matches:
        raise FileNotFoundError("No droid-data-*.csv found in " + import_dir + "/")
    return matches[-1]


def read_sheet(csv_path):
    df = pd.read_csv(csv_path, dtype=str, keep_default_na=False, encoding="utf-8-sig")
    df.columns = [c.strip() for c in df.columns]
    name_col = next((c for c in NAME_COLUMNS if c in df.columns), None)
    if name_col is None:
        raise ValueError("The CSV needs a 'Droid Name' column.")
    missing = [c for c in ["Class", "Rarity"] + VARIANTS if c not in df.columns]
    if missing:
        raise ValueError("The CSV is missing column(s): " + ", ".join(missing))
    return df, name_col


def build(csv_path):
    df, name_col = read_sheet(csv_path)
    droids, seen = [], {}
    paths_map = {str(p): {str(r): [] for r in range(1, REBIRTHS + 1)} for p in range(1, PATHS + 1)}
    entries = 0

    for i, row in df.iterrows():
        line = i + 2  # row number in the sheet (row 1 is the header)
        name = row[name_col].strip()
        if not name:
            if any(str(v).strip() for v in row.values):
                warn("Row %d has data but no droid name, so it was skipped." % line)
            continue
        cls, rar = row["Class"].strip(), row["Rarity"].strip()
        if name in seen:
            warn("Row %d: '%s' is a repeat of row %d, so it was skipped." % (line, name, seen[name]))
            continue
        if not cls or not rar:
            warn("Row %d: '%s' is missing its class or rarity, so it was skipped." % (line, name))
            continue
        if cls not in CLASSES:
            warn("Row %d: '%s' has an unfamiliar class '%s'." % (line, name, cls))
        if rar not in RARITIES:
            warn("Row %d: '%s' has an unfamiliar rarity '%s'." % (line, name, rar))
        seen[name] = line
        droids.append({"Droid Name": name, "Class": cls, "Rarity": rar})

        for variant in VARIANTS:
            for token in row[variant].split(","):
                if not token.strip():
                    continue
                m = TOKEN_RE.match(token)
                if not m:
                    warn("Row %d: '%s' / %s has '%s', which isn't like 12-SRB3, so it was skipped." % (line, name, variant, token.strip()))
                    continue
                rebirth, path = int(m.group(1)), int(m.group(2))
                if not 1 <= rebirth <= REBIRTHS:
                    warn("Row %d: '%s' / %s has rebirth %d, outside 1-%d, so it was skipped." % (line, name, variant, rebirth, REBIRTHS))
                    continue
                paths_map[str(path)][str(rebirth)].append(
                    {"droid": name, "variant": variant, "class": cls, "rarity": rar})
                entries += 1

    for p in range(1, PATHS + 1):
        for r in range(1, REBIRTHS + 1):
            n = len(paths_map[str(p)][str(r)])
            if n != DROIDS_PER_REBIRTH:
                warn("Path %d, rebirth %d lists %d droid(s); expected %d. Check for a typo in the sheet." % (p, r, n, DROIDS_PER_REBIRTH))

    paths = {"sourceFile": os.path.basename(csv_path), "totalDroids": len(droids),
             "totalEntries": entries, "variants": VARIANTS, "paths": paths_map}
    return droids, paths


def main():
    csv_path = pick_latest_csv("csv-imports")
    droids, paths = build(csv_path)
    os.makedirs("data", exist_ok=True)
    with open(os.path.join("data", "droids.js"), "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.BASE_DROIDS = " + json.dumps(droids, indent=2) + ";\n")
    with open(os.path.join("data", "paths_data.js"), "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.PATHS_DATA = " + json.dumps(paths, indent=2) + ";\n")
    print("Wrote data/droids.js (%d droids) and data/paths_data.js (%d path entries) from %s"
          % (len(droids), paths["totalEntries"], csv_path))
    if warnings:
        print("%d warning(s) above. The data was still built." % len(warnings))


if __name__ == "__main__":
    main()
