## 5. Model state explicitly

Long, multi-stage, compacted, or handed-off work needs more than a list of instructions. Define the state that later decisions consume.

For every reused fact or decision, answer:

1. Where is it recorded?
2. What is its source and confidence?
3. When does it become authoritative or locked?
4. Who may change it?
5. What can reopen it?
6. How is unknown, unavailable, contradicted, or superseded represented?
7. How does it survive task changes, compaction, a new session, or handoff?

Separate at least:

- observed facts;
- user preferences;
- expert recommendations;
- model inferences;
- decisions and approvals;
- unresolved questions;
- completed actions and verification results.

When a later claim or decision depends on a source, distinguish:

```text
retrieved and supports claim
retrieved but does not support claim
not retrieved
contradicted
superseded
```

Do not store these as one undifferentiated summary. When recording a correction, supersede the previous value explicitly rather than letting both coexist.

Use serializable state when continuity matters. Prefer stable fields and exact artifact references to a narrative recap; keep prose where the nuance does not survive fields:

```yaml
goal: repair invoice import
scope:
  - src/import/invoice.ts
constraints:
  - keep_csv_schema_unchanged
observed:
  - missing currency currently defaults to USD
changed: []
verified: []
uncertain:
  - intended behavior for blank currency
next: resolve_blank_currency_rule
```

Use a delta after a shared, versioned baseline instead of repeatedly summarizing the whole history. Declare local labels before using them, and do not let private shorthand escape the context in which it is defined.

Derive volatile metadata such as counts, hashes, and parity checks mechanically where tooling exists; do not hand-state values that tooling can regenerate.

Treat lifecycle boundaries as distinct conditions:

- session start;
- task or mode change;
- compaction;
- retrieval or skill activation;
- handoff;
- persistent write;
- external action;
- completion.

Hydrate the state and durable control needed at the boundary. Do not rely on a standing instruction that tells the model to remember to rehydrate itself on every turn when the harness can perform the transition.

In long-running, compacted, or handed-off work, reconstruct a self-contained action or result record before a boundary where stale or partial state creates material risk, such as a handoff, persistent write, external action, or completion claim. Internal scratch state may be terse; a required boundary record must make actor, scope, evidence, and next action recoverable. Do not require a full record before every tool call or human-facing answer unless the harness or a target evaluation justifies that cost.

Detect a repeated next action without new evidence, a tool event, or a state change as a loop. Short clauses are not efficient if the workflow does not advance.
