import glob
import json
import os
import pandas as pd


def pick_latest_droids_csv(import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, "droids-*.csv")))
    if matches:
        return matches[-1]
    fallback = os.path.join(import_dir, "droids-20261205.csv")
    if os.path.exists(fallback):
        return fallback
    raise FileNotFoundError(f"No droids-*.csv found in {import_dir}/")


def build_droids(csv_path, out_dir="data"):
    os.makedirs(out_dir, exist_ok=True)
    df = pd.read_csv(csv_path)
    records = df.fillna("").to_dict(orient="records")

    out_json = os.path.join(out_dir, "droids.json")
    out_js = os.path.join(out_dir, "droids.js")

    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2)

    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.BASE_DROIDS = " + json.dumps(records, indent=2) + ";\n")

    print(f"Wrote {out_json} and {out_js} from {csv_path} ({len(records)} droids)")


def main():
    csv_path = pick_latest_droids_csv("csv-imports")
    build_droids(csv_path, "data")


if __name__ == "__main__":
    main()
