import glob
import json
import os


def pick_latest_credits_csv(import_dir="csv-imports"):
    matches = sorted(glob.glob(os.path.join(import_dir, "credits-*.csv")))
    if matches:
        return matches[-1]
    fallback = os.path.join(import_dir, "credits-20261205.csv")
    if os.path.exists(fallback):
        return fallback
    raise FileNotFoundError(f"No credits-*.csv found in {import_dir}/")


def parse_credits_csv(csv_path):
    with open(csv_path, "r", encoding="utf-8-sig") as f:
        lines = [line.strip() for line in f if line.strip()]

    credits_map = {}
    for line in lines[1:]:
        if "," not in line:
            continue
        rebirth_raw, credits_raw = line.split(",", 1)
        rebirth_raw = rebirth_raw.strip()
        if not rebirth_raw.isdigit():
            continue
        rebirth_num = int(rebirth_raw)
        credits_clean = credits_raw.strip().strip('"').replace(",", ".")
        credits_map[str(rebirth_num)] = credits_clean

    return {
        "sourceFile": os.path.basename(csv_path),
        "totalRebirths": len(credits_map),
        "credits": credits_map,
    }


def main():
    os.makedirs("data", exist_ok=True)
    csv_path = pick_latest_credits_csv("csv-imports")
    data = parse_credits_csv(csv_path)
    out_js = os.path.join("data", "credits_data.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("// Auto-generated from " + csv_path + "\n")
        f.write("window.CREDITS_DATA = " + json.dumps(data, indent=2) + ";\n")
    print(f"Wrote {out_js} from {csv_path} ({data['totalRebirths']} rebirths)")


if __name__ == "__main__":
    main()
