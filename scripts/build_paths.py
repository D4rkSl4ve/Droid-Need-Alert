import glob
import json
import os
import re
import pandas as pd

VARIANTS = [
    "Default",
    "Gold",
    "Diamond",
    "Rainbow",
    "Beskar",
    "Galactic",
    "Stellar",
    "Kyber",
]

TOKEN_RE = re.compile(r"^\s*(\d+)-SRB([1-6])\s*$")


def pick_latest_paths_csv(import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, "paths-*.csv")))
    if matches:
        return matches[-1]
    fallback = os.path.join(import_dir, "paths-20261205.csv")
    if os.path.exists(fallback):
        return fallback
    raise FileNotFoundError(f"No paths-*.csv found in {import_dir}/")


def parse_paths_csv(csv_path):
    df = pd.read_csv(csv_path)

    paths_map = {str(p): {str(r): [] for r in range(1, 51)} for p in range(1, 7)}
    total_entries = 0

    for _, row in df.iterrows():
        droid_name = str(row.get("Droid Blueprint Name", "")).strip()
        droid_class = str(row.get("Class", "")).strip()
        droid_rarity = str(row.get("Rarity", "")).strip()
        if not droid_name:
            continue

        for variant in VARIANTS:
            raw_val = row.get(variant)
            if pd.isna(raw_val):
                continue
            for token in str(raw_val).split(","):
                match = TOKEN_RE.match(token)
                if not match:
                    continue
                rebirth_num = int(match.group(1))
                path_num = int(match.group(2))
                if 1 <= path_num <= 6 and 1 <= rebirth_num <= 50:
                    paths_map[str(path_num)][str(rebirth_num)].append({
                        "droid": droid_name,
                        "variant": variant,
                        "class": droid_class,
                        "rarity": droid_rarity,
                    })
                    total_entries += 1

    return {
        "sourceFile": os.path.basename(csv_path),
        "totalDroids": int(len(df)),
        "totalEntries": total_entries,
        "variants": VARIANTS,
        "paths": paths_map,
    }


def main():
    os.makedirs("data", exist_ok=True)
    csv_path = pick_latest_paths_csv("csv-imports")
    data = parse_paths_csv(csv_path)
    out_js = os.path.join("data", "paths_data.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.PATHS_DATA = " + json.dumps(data, indent=2) + ";\n")
    print(f"Wrote {out_js} from {csv_path} ({data['totalEntries']} entries)")


if __name__ == "__main__":
    main()
