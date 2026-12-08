# Checkpoints and browser refinement

Use this for substantial premium-site runs. The agent performs the design and QA using the host's permitted tools. The Python runner records declared evidence, enforces stage order and rejects stale reports or unresolved material findings. It does not launch a browser, call a model, inspect screenshots, score taste, verify testimony or sandbox the agent. A complete record is not an independent quality verdict.

## Start a run

Choose a small working state file in an authorized location. Do not create evidence archives, commit screenshots or add tracking files to unrelated product source. Run the script by its installed absolute path:

```bash
python3 /path/to/premium-site/scripts/checkpoint.py init /work/site-run.json --format web --motion narrative
python3 /path/to/premium-site/scripts/checkpoint.py status /work/site-run.json
python3 /path/to/premium-site/scripts/checkpoint.py template /work/site-run.json > /work/stage-report.json
```

Replace the paths; no extra runtime dependencies are needed. Choose `native` for a native-only artifact, including Paper, and `web` for an executable page/prototype. Motion is `none`, `feedback` or `narrative`. Match the authorized output, not the easiest verification route. A web companion can have its own web run when delivered alongside Paper. Default refinement budget is three fix/recheck cycles; use `--max-refinements N` when the task or agreed budget calls for another bound.

Stages follow the skill:

| Stage | Required work |
|---|---|
| brief | Audience/offer assumptions, factual boundaries, content map, graphic/motion intensity |
| sources | Actual reference observations, art direction, chosen component sources and access/adoption status |
| representative | Hero and hardest meaningful graphic, rendered inspection, motion demonstration if applicable |
| critique | Specific review of the representative composition against brief and reference standard |
| full | Complete authorized page, varied composition and coherent visual rhythm |
| qa | Rendered visual craft, art direction, factual/scope review; web also needs actual browser, behavior, accessibility and reduced-motion checks |

The template contains the exact required check names for the current run. Fill it only after doing the work. Do not alter the stored state to skip a stage. No paid tool, external submission, publication, additional viewport scope or new implementation is authorized by the runner.

## Record observations, not checkboxes

Each report includes the current `stage` and integer `revision`, an `evidence` array and `checks`. An evidence entry has:
- `id`: a report-local identifier such as `hero-rest`.
- `kind`: `browser`, `native`, `source` or `review`.
- `target`: the actual URL, native artifact or source inspected.
- `reference`: the tool-result reference, relevant recording/capture location or concrete review record.
- `observation`: what was actually seen or exercised, including the state and viewport where relevant.

Each check has `status` (`pass`, `fail`, `not_applicable`), a concrete `note` and an `evidence` list containing evidence IDs. A browser check cannot pass on source inspection. Motion cannot pass on a storyboard or timing annotation. One capture may support several visual findings, but cannot prove keyboard, playback or other unexercised behavior.

Use `findings` for actionable issues: `{ "id": "F1", "severity": "major", "detail": "The stage labels collide during the selected-state transition; keep their hit regions fixed." }`. Use `blocker` for broken essential behavior or an unacceptable claim/accessibility problem, `major` for a material visual/behavioral failure, and `minor` for an isolated polish issue. Do not downgrade severity to advance. The runner retains findings; blocker/major findings prevent advancement until rechecked and resolved. Disclose any remaining minor findings.

`gaps` holds explicit applicability limitations and unproven boundaries. `not_applicable` is limited to reference/source situations with no applicable input, native-only motion that cannot be demonstrated in the allowed format, and reduced-motion checks when no motion is present. Copy the explanatory check note into `gaps`. Missing tools or failed checks for web delivery are failures, not a reason to mark its browser QA inapplicable.

Submit the filled report:

```bash
python3 /path/to/premium-site/scripts/checkpoint.py submit /work/site-run.json /work/stage-report.json
```

Exit 0 advances; exit 2 records a valid report but keeps the stage blocked by failed checks or material findings; exit 1 rejects an invalid report. Inspect `status` before acting on a failure. The state retains reports, open findings and limitations.

## Observe, critique, refine, recheck

1. **Observe the actual artifact.** Follow current host browser rules and the user's tool/viewport choices. Use available browser/native render tools; do not start a second automation stack merely to satisfy this script. A local preview server is appropriate only when permitted and needed to run/test the application, not solely to display a static visual. Never bypass host restrictions through a helper script.
2. **Exercise relevant states.** Inspect arrival and resting view, the hardest interior scene, closing conversion and the page's overall rhythm. Test the important selection/hover/focus states, scroll behavior, actual motion and reduced-motion path when present. Test representative widths only within scope. Test forms with permitted fixtures; do not send a real submission just for QA. Judge hierarchy, readability, specificity, assets, depth and pacing as well as functionality.
3. **Critique specifically.** Tie each finding to a section/state and observed symptom. Separate the four verdicts in quality-gates.md. Avoid numerical taste scores or an unsupported claim of parity with a reference. If the graphic concept is generic or the composition failed, change that decision before adding polish.
4. **Refine and invalidate stale proof.** Before changing previously reviewed work, run `refine` with a reason. Use `--from-stage representative` for a changed hero, signature graphic, shared styling or art direction; use `--from-stage full` for localized full-page fixes. This increments the revision and reopens the appropriate stages. Old reports remain history and cannot pass the new revision. Work performed within an unsubmitted stage does not need a separate refinement event for each small edit.
5. **Recheck the affected states.** Capture fresh rendered evidence after the fix, including the behavior or motion that failed. For shared changes, revisit representative scenes as well. Do not repeat unrelated checks without cause. Add the rechecked finding IDs to `resolves`; link the relevant fresh evidence and explain the resolution in the check notes. Do not close findings merely because code was edited.
6. **Stop honestly.** Continue without a new approval ceremony while within scope and budget. Once required checks pass and material findings are resolved, hand off through the host renderer. If the budget is exhausted, the tools fail or progress stops, leave the run incomplete and report the specific remaining finding/access gap. A changed architecture or rejected direction may need a new concept, not another identical retry. Never enlarge the refinement budget silently to keep looping.

```bash
python3 /path/to/premium-site/scripts/checkpoint.py refine /work/site-run.json --from-stage full --reason 'Fix F1 transition collision and recheck selection and reduced motion'
```

The runner is cooperative: it cannot detect arbitrary edits to a remote Paper file or prove that a recorded browser observation happened. The agent must call `refine` when reviewed work changes and use honest, revision-matched evidence. If the final artifact changes after QA, reopen and recheck it before claiming completion.
