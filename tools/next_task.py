#!/usr/bin/env python3
# Deterministic queue: never infer verification from outline coverage.
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def select(progress, tasks, limit=1):
    rows = {int(row["id"]): row for row in progress["coverage"]}
    priorities = [int(x) for x in re.findall(r"^- (\d+)(?:\s|$)", tasks, re.M)]
    ids = dict.fromkeys(priorities + list(rows))
    result = []
    for topic_id in ids:
        if topic_id not in rows:
            raise ValueError(f"Unknown topic in priority queue: {topic_id}")
        row = rows[topic_id]
        groups = set(row["outlineGroups"])
        if groups == set(range(1, 16)):
            continue
        result.append({"id": topic_id, "name": row["name"],
                       "missing_outline": sorted(set(range(1, 16)) - groups),
                       "expanded": row["expanded"],
                       "reviewStages": row["reviewStages"]})
        if len(result) >= limit:
            break
    return result

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, default=1)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        def row(i, groups):
            return {"id": i, "name": str(i), "outlineGroups": groups,
                    "expanded": bool(groups), "reviewStages": {"independentClinicianApproval": False}}
        p = {"coverage": [row(1, list(range(1,16))), row(2, [1]), row(3, [])]}
        assert [x["id"] for x in select(p, "- 1\n- 3\n- 2", 3)] == [3, 2]
        print("PASS: priority order, explicit outline completion and fallback")
        return
    if args.limit < 1:
        parser.error("--limit must be positive")
    progress = json.loads((ROOT / "PROGRESS.json").read_text(encoding="utf-8-sig"))
    if progress["summary"]["errors"]:
        raise SystemExit("Resolve structural errors before starting new chapter.")
    print(json.dumps(select(progress, (ROOT / "TASKS.md").read_text(encoding="utf-8"), args.limit), ensure_ascii=True, indent=2))

if __name__ == "__main__":
    main()
