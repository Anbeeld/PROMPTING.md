## 4. Route the task before running a workflow

When one artifact serves neighboring jobs, define the modes before defining their shared procedure. Examples include:

- answer, ask, execute, audit, revise, transform, and verify;
- build, repair, tailor, translate, review, and export;
- read, propose, approve, write, publish, and delete.

For each mode, state:

- how it is selected;
- what it does and does not authorize;
- required inputs and state;
- allowed tools and side effects;
- permitted user-visible output;
- completion and transition conditions.

Name plausible neighboring substitutions. An audit does not silently authorize a rewrite. A plan is not implementation. A translation does not authorize factual expansion. A request to improve an existing artifact does not automatically activate a build-from-scratch interview.

Express routes as a real partition:

- make branches mutually exclusive where possible;
- state precedence at any overlap;
- include positive, negative, and boundary cases;
- define a fallback for cases matching no branch;
- change the taxonomy or interface when intended scopes genuinely overlap.

Do not keep adding descriptive text to an undecidable route. If a competent human cannot determine which branch, skill, or tool applies, repair the architecture.

Avoid needless activation. An optional planning, research, review, delegation, or retrieval workflow should have a skip or scaled-down route when its cost is not justified. Do not add a skip path to a true safety invariant or required interface precondition.
