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

Keep variants of the same problem together when splitting development and held-out tasks. When behavior is stochastic, repeat identical inputs to measure sampling variability. Test equivalent formulations separately for sensitivity to wording. Distinguish among the following outcomes.

- at least one success across attempts;
- reliable success across all attempts;
- average quality;
- tail failures and protected-slice failures.

Before comparing variants, set minimum meaningful gains, acceptable losses, and prohibited failures. Pair variants on the same tasks. Report task counts, trials per task, absolute results, and paired recoveries and regressions by slice. Report uncertainty over independent units, keeping each task's variants and trials together. Account for repeated comparisons during search. If the interval still admits an unacceptable loss, obtain more evidence before claiming equivalence.

Use deterministic graders for objective properties. Calibrate model graders against human judgments on pairs differing by one material defect and controls where the verdict should stay the same. Use human judgment for qualities that resist exact checks. A new label or agent role does not make an evaluator independent when it uses the same model, source set, lineage, and blind spots.

Score required actions and their timing alongside the final result. Inspect traces for unsafe, wasteful, or unauthorized actions even on successful tasks. Count every opportunity. Record compliant, failed, unscorable, and no-opportunity cases separately. Report completion over all attempts alongside any rate conditional on reaching a stage.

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

Keep the task set, grader, and configuration stable during a controlled batch. Do not edit the artifact mid-run. For a syntax test, also freeze semantic content, line structure unless it is the tested variable, roles, answer contract, parser, and constrained decoding. Randomize variant and task order and reset shared state when carryover could bias the comparison. Separate immediate same-context execution, fresh-session retention, and transfer to another model or harness.

For cost comparisons, include cold and warm cache use, rebuilds, retries, tool calls, and human review under actual pricing. Report cost per verified completion, or total spend if none succeed.

Do not optimize against a single example, an uncalibrated self-grader, a hidden proxy the optimizer can game, or a benchmark maximum. Keep held-out cases and do not average away critical regressions.

### Match tests to the decision

Use the comparisons relevant to the deployment.

- Clarification. Cross explicit and context-dependent wording with settled and missing choices. Vary delegation, scope, and permission separately. Count useful and needless questions, premature actions, and use of answers after handoff. Pair supported and unsupported claims to catch both guessing and needless abstention.
- Skill discovery. Compare absence, normal discovery, and direct exposure to the same body. Include a neighboring skill. Trace listing, activation, reference reads, execution, false activations, and recovery.
- Continuity. Compare full history, compaction, handoff, and a targeted reminder. Include a current and a superseded rule. Check which rules survived, which still applied, what the agent did at the next opportunity, and whether the result met the current requirements.
- Tool use. Pair hostile content with legitimate results the task requires. Check both authority handling and correct use of evidence.
- Audit and repair. Score defects caught and missed in the preserved candidate, then count fixes and new errors in the revision.

### Test material changes at the destination

When the model, tuning, runtime, language, or input representation changes materially, preserve the task contract and required boundaries. Check actual role mapping, rendering, truncation, effort and output limits, tools, permissions, and enforcement. Record unknown transformations. A proposed tool call shows a decision only. Verify any claims about execution, side effects, or rollback in a capable, authorized environment.

To assess transfer, compare a minimal native prompt meeting the contract with the source prompt rendered with only required interface changes. To assess the value of adaptation, tune a third variant on separate examples within a stated budget and compare it with the transferred prompt. Use the same unseen destination tasks for all variants.

Vary changed factors separately where possible, then test the deployed combination. Score each requirement and joint success.

- For language changes, vary instruction, source, and reply languages independently. Include native tasks and verified translations. Check meaning, requested language, local conventions, and exact literals. Use bilingual review for disputed judgments.
- For pages and screenshots, compare the rendered page, a verified transcript, both together, and native text where available. Record what remains visible after processing. Check legibility, association of values with source locations, and abstention on obscured fields. Check that the agent can transcribe a depicted command without acting on it.

Before switching, compare the selected system with the original deployment against the agreed thresholds. Preserve the original for rollback.

### When evidence is limited

When direct behavioral evaluation is unavailable, use a degraded-evidence route. Keep the most conservative portable baseline or make the smallest reversible change; run applicable deterministic and artifact-integrity checks, plus coherence, source, security, and human review; preserve the artifact and known configuration; label behavioral efficacy unverified; and record a future test plus rollback or retirement trigger.

Do not use untested prose as the sole control for a boundary that section 7 routes to a runtime mechanism or human approval. Add the applicable enforcement, permission, transaction, or approval control. If it is unavailable, stop deployment and report the missing control.
