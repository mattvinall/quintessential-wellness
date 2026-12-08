"""Exercise stage-order, stale-evidence and QA/refinement boundaries through the CLI."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).with_name("checkpoint.py")


class CheckpointTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.state = Path(self.temp.name) / "run.json"
        self.report_path = Path(self.temp.name) / "report.json"

    def call(self, command, *args, code=0):
        result = subprocess.run([sys.executable, str(SCRIPT), command, str(self.state), *args], text=True, capture_output=True)
        self.assertEqual(result.returncode, code, result.stderr or result.stdout)
        return result

    def init(self, format="web", motion="narrative", budget=3):
        self.call("init", "--format", format, "--motion", motion, "--max-refinements", str(budget))

    def state_data(self):
        return json.loads(self.state.read_text())

    def report(self):
        report = json.loads(self.call("template").stdout)
        kind = "browser" if self.state_data()["format"] == "web" else "native"
        report["evidence"] = [{"id": "e1", "kind": kind, "target": "fixture://page", "reference": "synthetic-test-capture", "observation": "Synthetic rendered fixture for validating the runner, not a real design review."}]
        for check in report["checks"].values():
            check.update(status="pass", note="Synthetic fixture check", evidence=["e1"])
        return report

    def submit(self, report, code=0):
        self.report_path.write_text(json.dumps(report))
        return self.call("submit", str(self.report_path), code=code)

    def reach(self, stage):
        while self.state_data()["stage"] != stage:
            self.submit(self.report())

    def test_order_and_existing_state_are_preserved(self):
        self.init()
        initial = self.state.read_text()
        report = self.report()
        report["stage"] = "qa"
        self.submit(report, code=1)
        self.call("init", "--format", "web", "--motion", "none", code=1)
        self.assertEqual(self.state.read_text(), initial)

    def test_web_requires_browser_and_actual_motion_evidence(self):
        self.init()
        self.reach("representative")
        report = self.report()
        report["evidence"][0]["kind"] = "source"
        self.submit(report, code=1)
        report["evidence"].append({**report["evidence"][0], "id": "browser", "kind": "browser"})
        report["checks"]["browser"]["evidence"] = ["browser"]
        self.submit(report, code=1)  # The timing note still cannot prove motion.
        report["checks"]["motion"]["evidence"] = ["browser"]
        self.submit(report)
        self.assertEqual(self.state_data()["stage"], "critique")

    def test_web_qa_cannot_be_waived(self):
        self.init(motion="none")
        self.reach("qa")
        report = self.report()
        report["checks"]["browser"].update(status="not_applicable", note="Browser unavailable")
        report["gaps"] = ["Browser unavailable"]
        self.submit(report, code=1)
        self.assertEqual(self.state_data()["stage"], "qa")

    def test_failed_qa_refines_rechecks_and_rejects_stale_reports(self):
        self.init()
        self.reach("qa")
        stale = self.report()
        failed = self.report()
        failed["checks"]["motion"]["status"] = "fail"
        failed["findings"] = [{"id": "F1", "severity": "major", "detail": "Fixture label collision during motion"}]
        self.submit(failed, code=2)
        self.assertEqual(self.state_data()["stage"], "qa")
        self.call("refine", "--from-stage", "full", "--reason", "Fix and recheck F1")
        self.assertEqual(self.state_data()["revision"], 2)
        self.reach("full")
        # A new report must recheck and resolve the retained finding.
        fixed = self.report()
        fixed["resolves"] = ["F1"]
        self.submit(fixed)
        self.submit(stale, code=1)
        self.submit(self.report())
        self.assertEqual(self.state_data()["stage"], "complete")

    def test_open_material_finding_blocks_all_pass_report(self):
        self.init()
        self.reach("qa")
        report = self.report()
        report["findings"] = [{"id": "F1", "severity": "major", "detail": "Generic scene does not explain the offer"}]
        self.submit(report, code=2)
        self.submit(self.report(), code=2)
        self.assertEqual(self.state_data()["stage"], "qa")

    def test_budget_exhaustion_does_not_claim_completion(self):
        self.init(budget=0)
        self.reach("qa")
        report = self.report()
        report["checks"]["visual_craft"]["status"] = "fail"
        self.submit(report, code=2)
        self.call("refine", "--from-stage", "full", "--reason", "Needs revision", code=1)
        self.assertEqual(self.state_data()["stage"], "qa")

    def test_additional_failed_check_is_not_ignored(self):
        self.init()
        self.reach("qa")
        report = self.report()
        report["checks"]["asset_loading"] = {"status": "fail", "note": "Fixture image failed to load", "evidence": ["e1"]}
        self.submit(report, code=2)
        self.assertEqual(self.state_data()["stage"], "qa")

    def test_finding_cannot_be_overwritten_with_lower_severity(self):
        self.init()
        self.reach("qa")
        report = self.report()
        report["findings"] = [
            {"id": "F1", "severity": "major", "detail": "Major fixture defect"},
            {"id": "F1", "severity": "minor", "detail": "Attempt to hide it"},
        ]
        self.submit(report, code=1)
        self.assertEqual(self.state_data()["stage"], "qa")

    def test_native_storyboard_keeps_motion_gap_without_fake_browser(self):
        self.init(format="native")
        while self.state_data()["stage"] != "complete":
            report = self.report()
            if "motion" in report["checks"]:
                report["checks"]["motion"].update(status="not_applicable", note="Native-only storyboard; playback unproven")
                report["gaps"] = ["Native-only storyboard; playback unproven"]
            self.submit(report)
        self.assertIn("Native-only storyboard; playback unproven", self.state_data()["gaps"])


if __name__ == "__main__":
    unittest.main()
