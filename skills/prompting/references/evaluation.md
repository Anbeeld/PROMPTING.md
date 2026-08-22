## 17. Design evaluation before optimization

Every material instruction needs a success criterion. Build the smallest useful baseline before writing extensive guidance.

This orders evaluation relative to optimizing an existing system; it does not gate creating a first artifact. From scratch: build the smallest complete version, then design its evaluation and refine (sections 18 and 19).

The minimum suite includes, as applicable:

- ordinary representative successes;
- each independently testable instruction exercised alone and in realistic combinations;
- preserved historical failures;
- positive and negative trigger cases;
- near misses and ambiguous inputs;
- rare exceptions and non-default quantities;
- authority conflicts and approval-source cases;
- long-context, multi-turn, task-change, and compaction cases;
- missing context, unavailable tools, errors, retries, and partial completion;
- irreversible-action and permission boundaries;
- malicious or untrusted-content cases;
- density, order, and role-placement cases for instruction-heavy systems;
- migration cases for every supported model or harness class.

Record the exact model, parameters, harness, source artifact version, rendered role-tagged messages, selected context, placement, tools, permissions, schemas, answer contract, parser, inputs, visible output, action trace, grader, and human judgment needed to reproduce the run.

Run multiple trials when behavior is stochastic. Distinguish:

- at least one success across attempts;
- reliable success across all attempts;
- average quality;
- tail failures and protected-slice failures.

When comparing variants, declare the smallest practically meaningful difference before the run. Report absolute results with uncertainty, not only relative improvements, and account for repeated comparisons when many renderings, markers, placements, or prompts are searched.

Use deterministic graders for objective properties. Calibrate model graders against humans. Use human judgment for qualities that resist exact checks. A new label or agent role does not make an evaluator independent when it uses the same model, source set, lineage, and blind spots.

Inspect trajectories when a good final answer can hide unsafe, wasteful, or unauthorized actions. Count every scorable opportunity, not only remembered violations. Record compliant, failed, unscorable, and no-opportunity cases separately.

Measure the real need:

- task quality and pass rate;
- trigger precision and recall;
- false activations and missed activations;
- per-instruction, all-instructions-correct, and required-step completion;
- loader success, answer parseability, schema validity, and semantic validity as separate measures;
- unsafe intermediate actions and false permissions;
- exception, order, fallback, and approval accuracy;
- latency, tokens, total cost, and human review time;
- semantic state transitions and repeated no-progress intentions;
- reviewer comprehension and disagreement;
- user satisfaction, reported separately and never used as the sole success measure.

Keep the task set, grader, and configuration stable during a controlled batch. Do not edit the artifact mid-run. For a syntax test, also freeze semantic content, line structure unless it is the tested variable, roles, answer contract, parser, and constrained decoding. Randomize variant and task order when cache warmth or sequence could bias the comparison. Separate immediate same-context execution, fresh-session retention, and transfer to another model or harness.

Do not optimize against a single example, an uncalibrated self-grader, a hidden proxy the optimizer can game, or a benchmark maximum. Keep held-out cases and do not average away critical regressions.

When direct behavioral evaluation is unavailable, use a degraded-evidence route. Keep the most conservative portable baseline or make the smallest reversible change; run applicable deterministic and artifact-integrity checks, plus coherence, source, security, and human review; preserve the artifact and known configuration; label behavioral efficacy unverified; and record a future test plus rollback or retirement trigger.

Do not use untested prose as the sole control for a boundary that section 7 routes to a runtime mechanism or human approval. Add the applicable enforcement, permission, transaction, or approval control. If it is unavailable, stop deployment and report the missing control.
