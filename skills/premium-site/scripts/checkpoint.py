#!/usr/bin/env python3
"""Track declared design evidence and stage order. Does not operate a browser or judge taste."""
import argparse
import json
import os
from pathlib import Path
import sys
import tempfile

STAGES = ("brief", "sources", "representative", "critique", "full", "qa")
BASE_CHECKS = {
    "brief": ("brief", "content_map", "intensity"),
    "sources": ("reference_analysis", "component_sources"),
    "representative": ("composition", "subject_specific_visual", "rendered_review"),
    "critique": ("design_critique",),
    "full": ("complete_scope", "page_rhythm"),
    "qa": ("visual_craft", "art_direction", "scope_and_claims"),
}
OPTIONAL_CHECKS = {"reference_analysis", "component_sources", "motion", "reduced_motion"}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(Path(path).read_text())


def save(path, value):
    path = Path(path)
    with tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False) as f:
        temporary = Path(f.name)
        json.dump(value, f, indent=2)
        f.write("\n")
    try:
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)


def requirements(state):
    if state["stage"] == "complete":
        return []
    checks = list(BASE_CHECKS[state["stage"]])
    if state["stage"] in ("representative", "qa"):
        checks.append("browser" if state["format"] == "web" else "native_render")
        if state["motion"] != "none":
            checks.append("motion")
    if state["stage"] == "qa" and state["format"] == "web":
        checks += ["behavior", "accessibility", "reduced_motion"]
    return checks


def status(state):
    return {
        "stage": state["stage"], "revision": state["revision"],
        "required_checks": requirements(state),
        "refinements": state["refinements"],
        "remaining_refinements": state["max_refinements"] - state["refinements"],
        "open_findings": [v for v in state["findings"].values() if not v["resolved"]],
        "gaps": state["gaps"],
        "meaning": "Declared evidence only; completion is not an automatic quality verdict.",
    }


def submit(state, report):
    require(isinstance(report, dict), "Report must be an object.")
    require(state["stage"] != "complete", "Run is complete. Use refine before submitting changed work.")
    require(report.get("stage") == state["stage"], "Report must match the current stage; stages cannot be skipped.")
    require(report.get("revision") == state["revision"], "Stale revision. Inspect and report the current artifact again.")
    evidence = report.get("evidence", [])
    require(isinstance(evidence, list) and evidence, "Supply actual tool/artifact evidence.")
    indexed = {}
    for item in evidence:
        require(isinstance(item, dict), "Evidence entries must be objects.")
        for key in ("id", "kind", "target", "reference", "observation"):
            require(isinstance(item.get(key), str) and item[key].strip(), f"Evidence requires {key}.")
        require(item["id"] not in indexed, "Evidence IDs must be unique within the report.")
        require(item["kind"] in ("browser", "native", "source", "review"), "Unknown evidence kind.")
        indexed[item["id"]] = item
    checks = report.get("checks", {})
    require(isinstance(checks, dict), "checks must be an object.")
    require(set(requirements(state)).issubset(checks), "Report every required check from the current template.")
    for key in checks:
        check = checks.get(key, {})
        require(isinstance(check, dict), f"{key} must be a result object.")
        require(check.get("status") in ("pass", "fail", "not_applicable"), f"Report a result for {key}.")
        require(isinstance(check.get("note"), str) and check["note"].strip(), f"Explain {key}.")
        refs = check.get("evidence", [])
        require(isinstance(refs, list) and refs and all(isinstance(r, str) and r in indexed for r in refs), f"Link {key} to evidence IDs.")
        if check["status"] == "not_applicable":
            allowed = key in OPTIONAL_CHECKS
            if key == "motion":
                allowed = state["format"] == "native"
            if key == "reduced_motion":
                allowed = state["motion"] == "none"
            require(allowed, f"{key} cannot be waived as not applicable.")
            require(isinstance(report.get("gaps"), list) and check["note"] in report["gaps"], "Record the applicability limitation in gaps as well.")
        if key in ("browser", "native_render") and check["status"] == "pass":
            kind = "browser" if key == "browser" else "native"
            require(any(indexed[r]["kind"] == kind for r in refs), f"{key} requires {kind} evidence, not source inspection.")
        if key == "motion" and check["status"] == "pass":
            kind = "browser" if state["format"] == "web" else "native"
            require(any(indexed[r]["kind"] == kind for r in refs), "Motion requires rendered playback evidence, not source or a timing note.")
    gaps = report.get("gaps", [])
    require(isinstance(gaps, list) and all(isinstance(g, str) and g.strip() for g in gaps), "gaps must be a list of explanations.")
    additions = report.get("findings", [])
    require(isinstance(additions, list), "findings must be a list.")
    added_ids = set()
    for finding in additions:
        require(isinstance(finding, dict), "Findings must be objects.")
        require(isinstance(finding.get("id"), str) and finding["id"].strip(), "Finding requires an ID.")
        require(isinstance(finding.get("detail"), str) and finding["detail"].strip(), "Finding requires actionable detail.")
        require(finding.get("severity") in ("blocker", "major", "minor"), "Use blocker, major or minor severity.")
        require(finding["id"] not in state["findings"], "Finding already exists; resolve it after rechecking instead of replacing it.")
        require(finding["id"] not in added_ids, "Finding IDs must be unique within the report.")
        added_ids.add(finding["id"])
    resolves = report.get("resolves", [])
    require(isinstance(resolves, list) and all(isinstance(r, str) for r in resolves), "resolves must be finding IDs.")
    for finding_id in resolves:
        require(finding_id in state["findings"], "Cannot resolve an unknown finding.")
        require(state["stage"] in ("representative", "critique", "full", "qa"), "Resolve findings only after a rendered recheck or critique.")
        require(all(c["status"] != "fail" for c in checks.values()), "Cannot resolve findings while checks fail.")
        if state["stage"] == "full":
            kind = "browser" if state["format"] == "web" else "native"
            require(any(e["kind"] == kind for e in evidence), "Resolving a full-page finding requires fresh rendered evidence.")
    for finding in additions:
        state["findings"][finding["id"]] = {**finding, "resolved": False}
    for finding_id in resolves:
        state["findings"][finding_id]["resolved"] = True
    state["gaps"] = list(dict.fromkeys(state["gaps"] + gaps))
    state["reports"].append(report)
    blocked = any(c["status"] == "fail" for c in checks.values())
    blocked |= any(not f["resolved"] and f["severity"] in ("blocker", "major") for f in state["findings"].values())
    if not blocked:
        index = STAGES.index(state["stage"]) + 1
        state["stage"] = STAGES[index] if index < len(STAGES) else "complete"
    return blocked


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    init = sub.add_parser("init")
    init.add_argument("state")
    init.add_argument("--format", choices=("native", "web"), required=True)
    init.add_argument("--motion", choices=("none", "feedback", "narrative"), required=True)
    init.add_argument("--max-refinements", type=int, default=3)
    for command in ("status", "template", "submit", "refine"):
        p = sub.add_parser(command)
        p.add_argument("state")
        if command == "submit":
            p.add_argument("report")
        if command == "refine":
            p.add_argument("--from-stage", choices=("representative", "full"), required=True)
            p.add_argument("--reason", required=True)
    args = parser.parse_args()
    if args.command == "init":
        require(args.max_refinements >= 0, "Refinement budget cannot be negative.")
        state = {"version": 1, "format": args.format, "motion": args.motion,
                 "stage": "brief", "revision": 1, "refinements": 0,
                 "max_refinements": args.max_refinements, "reports": [], "findings": {}, "gaps": []}
        with Path(args.state).open("x") as f:
            json.dump(state, f, indent=2)
            f.write("\n")
    else:
        state = read(args.state)
        require(state.get("version") == 1 and state.get("stage") in (*STAGES, "complete"), "Unsupported checkpoint state.")
        if args.command == "template":
            require(state["stage"] != "complete", "Run is complete.")
            print(json.dumps({"stage": state["stage"], "revision": state["revision"],
                              "evidence": [{"id": "e1", "kind": "review", "target": "", "reference": "", "observation": ""}],
                              "checks": {k: {"status": "fail", "note": "", "evidence": ["e1"]} for k in requirements(state)},
                              "findings": [], "resolves": [], "gaps": []}, indent=2))
            return 0
        if args.command == "refine":
            require(args.reason.strip(), "Explain the refinement.")
            require(state["refinements"] < state["max_refinements"], "Refinement budget exhausted. Report unresolved findings; do not claim completion.")
            require(state["stage"] == "complete" or STAGES.index(state["stage"]) >= STAGES.index(args.from_stage), "Cannot refine an unbuilt stage or skip prerequisites.")
            state["refinements"] += 1
            state["revision"] += 1
            state["stage"] = args.from_stage
            state["reports"].append({"event": "refine", "revision": state["revision"], "reason": args.reason})
            save(args.state, state)
        if args.command == "submit":
            blocked = submit(state, read(args.report))
            save(args.state, state)
            print(json.dumps(status(state), indent=2))
            return 2 if blocked else 0
    print(json.dumps(status(state), indent=2))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, OSError, KeyError, TypeError) as error:
        print(f"checkpoint: {error}", file=sys.stderr)
        sys.exit(1)
