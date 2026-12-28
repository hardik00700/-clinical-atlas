#!/usr/bin/env python3
"""Check generated review metadata and select via the sole live workflow."""
import argparse
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]

def validate_flags(progress):
    for row in progress["coverage"]:
        groups = row["outlineGroups"]
        stages = row["reviewStages"]
        if groups != sorted(set(groups)) or not set(groups) <= set(range(1,16)):
            raise ValueError(f"Invalid outline groups: {row['id']}")
        if stages["independentClinicianApproval"]:
            raise ValueError("Unexpected clinician approval; require documented independent review")
        if any(stages[k] < 0 for k in ("draft","recordedSourceReview","legacyOrUnclassified")):
            raise ValueError("Negative review count")
    if progress["summary"]["errors"]:
        raise ValueError("Resolve structural errors first")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    p = json.loads((ROOT / "PROGRESS.json").read_text(encoding="utf-8-sig"))
    validate_flags(p)
    if args.self_test:
        print("PASS generated outline/review-stage data")
        return
    subprocess.run(["node", "tools/workflow.cjs", "next"], cwd=ROOT, check=True)

if __name__ == "__main__":
    main()
