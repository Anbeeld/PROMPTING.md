## 10. Engineer context for signal

Include the smallest sufficient set of relevant facts, constraints, examples, tool interfaces, and state. Determine sufficiency from evaluation, not a universal line or token limit.

Remove or avoid loading:

- obsolete and superseded instructions;
- duplicate propositions and generic exhortation;
- irrelevant or near-miss examples;
- facts the model can safely infer or inspect;
- descriptions of capabilities already encoded by a schema;
- stale model workarounds;
- time-relative guidance without a version or date;
- references that are never selected or used.

Preserve:

- authority, authorization, trust, and privacy boundaries;
- rare but material constraints and exceptions;
- non-inferable runtime facts;
- exact interfaces, commands, identifiers, and compatibility requirements;
- current phase, completed inputs, locked decisions, unresolved blockers, and next action;
- facts and source status needed to support a later claim or decision.

Distinguish three costs:

1. discovery metadata or always-on text;
2. ordinary selected task-time load, including mandatory references;
3. maximum load when every optional resource is selected.

A small main file can hide a large mandatory load. A large unselected resource can cost nothing at task time. Measure the actual lifecycle.

Use progressive disclosure when material is not needed for every task. Keep the always-on spine sufficient to select the correct detail. Mark optional or droppable material explicitly when the runtime supports budget-sensitive selection.

Evaluate progressive disclosure in stages:

1. Was the capability discoverable?
2. Did the route activate on positive cases and stay inactive on near negatives?
3. Did the main body and required references load?
4. Given the loaded content, did execution satisfy the task?

If omission is unacceptable, keep a compact invariant always available or enforce it in the runtime. Progressive disclosure is capacity, not compliance.

Retire or narrow the route when staged evaluation shows unacceptable retrieval misses, false activations, or downstream failures. Apply the fallback above according to the diagnosed failure, or remove the material when it is obsolete, and compare the result on total workflow cost.

Provide a fallback when retrieval is unavailable or unreliable. Do not assume a large context window means uniform use of its contents.

Treat token count, source-file length, selected context size, and the number of independently active instructions as different load variables. Reducing one does not prove that another improved.

## 11. Control instruction density and placement

For an instruction-dense or persistent system, or when added rules coincide with omissions or false activation, count the independently testable instructions active for a task. Do not use lines, sections, or tokens as a substitute for that count: one sentence can contain several obligations, while a long example may contain none.

As active requirements accumulate, measure both:

- per-instruction compliance, including false activation;
- all-instructions-correct performance for the whole run.

When density is a plausible failure source or a material design variable, measure a curve rather than comparing only one short and one long prompt. Exercise each instruction, vary order where order is not semantic, preserve earlier and later positions, and inspect which classes of rule fail first. Do not infer a universal safe count from one model or benchmark.

Treat a sharp density regression as an architecture problem before treating it as a wording or formatting problem. Reconcile duplicates, remove inactive requirements, move task-specific detail behind tested routing, or replace exact prose obligations with deterministic controls. Splitting an overloaded prompt into files, messages, skills, or retrieved modules helps only if selection, loading, precedence, and omission behavior also pass.

Placement is a separate variable. Native system, developer, user, and tool roles can carry different authority and lifecycle semantics, so do not move a rule to an unauthorized role merely to improve a score. Where more than one placement is semantically valid, compare the same rendered content on the deployed model and harness. No role is a universal adherence winner.

Surface formatting does not cure instruction overload. A cleaner rendering can improve review or reduce tokens while the all-correct rate continues to collapse.
