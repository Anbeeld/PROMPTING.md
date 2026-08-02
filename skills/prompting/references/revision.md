## 18. Separate execution, audit, repair, and verification

For complex outputs that often miss material requirements on the first pass, use a staged pipeline:

```text
execute -> preserve -> audit -> accept findings -> revise -> verify -> stop
```

### Execute

Produce the first complete candidate and preserve it. Do not silently replace the object being evaluated.

### Audit

Inspect the candidate without mutation. For each applicable requirement, record the rule or criterion, concrete output evidence, expected consequence, severity, and proposed repair. Permit `pass`, `fail`, and `not applicable`, including a null finding set.

An evaluator required to find problems will manufacture them. Define a materiality threshold.

### Accept findings

For low-risk work, the same agent may continue. For subjective, costly, external, or high-impact work, let a human or separate calibrated evaluator accept, reject, or narrow findings before mutation.

### Revise

Map each change to an accepted finding. Preserve invariants and avoid unrelated polish. Repair a shared root cause once rather than editing several copies.

### Verify

Rerun the failed checks and relevant regressions. Use deterministic checks for objective properties and independent review when the outcome warrants it. A completed rewrite is not evidence that the finding is fixed.

### Stop

Stop when criteria pass, residual limits are accepted, no material new finding appears, or further work needs new information or authority. Do not prescribe a universal number of passes. Repeated self-rewriting can circulate, flatten useful variation, or introduce drift.

Self-audit gives the model a second opportunity to retrieve and apply rules. It is not independent validation.

## 19. Revise from observed failures

For material prompt-system optimization or incident repair, preserve the smallest record needed to attribute the failure and evaluate the proposed change:

Field: Question

Failure: What exact behavior occurred, and on how many opportunities?
Surface: Which prompt, file, route, skill, tool, state, permission, or grader was involved?
Configuration: Which model, harness, tools, parameters, and context ran?
Cause: What attributes the failure to this layer rather than another?
Proposed mechanism: Why should the change affect the observed failure?
Counter-cost: What could over-trigger, regress, slow down, or become less safe?
Evaluation: Which target, non-trigger, exception, regression, and adversarial cases will run?
Falsifier: What result will cause the rule to be narrowed, removed, or moved to another layer?

For a typo, verified factual correction, required interface update, or low-risk clarification, keep only the change and proportionate validation. Do not impose the full optimization record on a routine edit.

Preserve a known baseline. For a new artifact, begin with the smallest baseline that exposes missing requirements, then add one evidenced mechanism. For an accumulated artifact, subtract one coherent candidate at a time while preserving validated behavior. Restore content when the change regresses.

Continue a repair loop only while new evidence changes the diagnosis and the next action remains in scope. Stop when the same failure repeats without a new cause, risk expands, or user input or a runtime change is required. Do not use an arbitrary universal retry count.

After a change, check dependent rules for duplicate statements, stale references, branch overlap, authority drift, and lost exceptions. Re-run the target and regression suites from a fresh context on the frozen result before calling the change effective.

Fluency, a clean diff, a commit, a checklist, a positive user reaction, or the absence of noticed failures is not a behavioral result. Report what actually ran and what remains unverified.
