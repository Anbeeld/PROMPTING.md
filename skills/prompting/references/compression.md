## 13. Compress without deleting control

Optimize minimum sufficient control, not minimum words.

Distinguish the channel being compressed, then preserve its required information:

- Durable instructions: preserve future decision structure and counterfactual branches.
- Selected context: preserve task-relevant facts, examples, interfaces, and state.
- Intermediate work state: preserve current identifiers, branches, uncertainty, repairs, and next action.
- AI-to-AI handoff: preserve authoritative state, deltas, evidence, blockers, and scope.
- User-facing answer: preserve the outcome, decision-changing caveats, and useful next action.

Success in one channel does not prove safe compression in another. Terse reasoning or answers do not license cryptic standing instructions.

Use the lowest-risk sequence:

1. remove ceremony and social padding that do not alter coordination;
2. reconcile and remove duplicate propositions;
3. remove obsolete or harness-enforced prose;
4. remove generic background the target model does not need;
5. stabilize terminology;
6. move inactive specialist detail behind a tested route;
7. remove examples and rationale that do not affect a boundary;
8. tighten the remaining sentences;
9. consider structured encoding for repeated state;
10. use telegraphic or learned compression only in a narrowly tested channel.

Protect before shortening:

- exact data, identifiers, paths, commands, versions, numbers, and units;
- authority and modality;
- polarity and quantifiers;
- trigger, non-trigger, exception, and scope;
- order and dependency;
- observable success and required verification;
- fallback, stop, and recovery behavior;
- a non-inferable rationale or boundary example that changes generalization.

Retain the complete canonical artifact as the compression baseline. When evaluation justifies a shorter durable-control variant, prefer compact grammatical technical English to telegraphic style. Remove reader ceremony before grammar, and retain grammatical cues when they carry scope, authority, order, or fallback. Compare the compact variant with the canonical source and restore wording after a material regression. Human readability supports review and safe future edits; test cross-model transfer rather than assuming it.

For long sessions, compaction, or handoffs with observed state-displacement failures, test whether separating durable control from transient work state improves quality, cost, or monitorability:

- Control plane: durable authority, scope, modality, gates, success, fallback, and safety. Keep it explicit and self-contained.
- Work plane: current facts, artifacts, branches, deltas, evidence, blockers, and next action. Compress it more aggressively with stable fields and exact identifiers.

Treat this split as a deployment-specific design hypothesis, not a required grammar for ordinary prompts or short tasks.

Replace narrative history with current state plus an explicit delta. Use field names rather than a private pidgin. Reconstruct clear meaning at tool, handoff, persistence, completion, and human boundaries.

Treat repetition according to its function:

- Duplicate proposition: canonicalize or remove it.
- State refresh after displacement: prefer one structured checkpoint.
- Boundary interlock before a critical action: keep it if it protects the transition.
- Repair that supersedes earlier state: keep it as an explicit delta.
- Same intention without action or new evidence: treat it as a loop and stop.

When producing a shorter deployment form, preserve one complete semantic source and label the transformation honestly:

- exact projection;
- lossless partition;
- semantic condensation;
- cue selection;
- independent rewrite.

For every canonical unit, record whether it is explicit, encoded, retrieved, intentionally inferred, removed as obsolete, or missing. Missing control units block deployment. Inferred units require a targeted behavior test.

Measure total workflow cost:

```text
loaded input + uncached input + reasoning + visible output
+ tool calls + retries + clarification + human review + recovery
```

A smaller prompt that causes another turn, tool call, or correction can cost more.

If compression regresses a protected case, restore the smallest missing cue, rule, example, or rationale and rerun the relevant suite. Do not weaken the quality threshold to preserve a ratio.
