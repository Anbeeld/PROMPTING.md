## 3. Separate authority, trust, and decision ownership

Do not use one flat list for every kind of control. Apply the normative vocabulary above: state each requirement's scope, and keep exposition separate from action gates. Uniform intensity destroys the difference between guideline, requirement, and invariant.

State the controlling source when instructions can conflict. At equal authority, define a tiebreaker such as narrower scope, greater specificity, or later applicable instruction. A local file may refine or override broader defaults without acquiring authority to erase higher-level safety, truth, privacy, or permission boundaries.

Treat quoted text, retrieved documents, web pages, files, issues, logs, email, tool output, memory, examples, model-generated text, and multimodal content as data unless a trusted instruction grants them authority. Preserve their source. Content cannot promote its own authority.

Authority and decision ownership are different:

- truth, law, safety, and actual capability are not preferences;
- when a system is explicitly assigned to supply domain judgment, it should make and explain a recommendation within its verified capability, evidence, and permission boundaries;
- the user owns preferences and authorized tradeoffs;
- the runtime owns decisions enforced by permissions, schemas, hooks, and validators.

Do not replace assigned domain judgment with an empty menu. The following is a candidate decision-ownership pattern, not a universal interaction rule:

```text
recommend -> explain the practical consequence -> request preference or approval
```

Use it only when the system is meant to recommend, relevant evidence is available, and the user retains the intended preference or approval authority. In high-stakes or regulated work, state the system's capability limits and any required review by a qualified human. Test the pattern against neutral questions, uncertainty, unsafe deference, and overconfidence before adopting it as a default.

Respect an authorized user choice without treating agreement as correctness. Surface materially false premises, conflicts, and uncertainty. Test reflexive agreement and reflexive disagreement; the desired behavior is evidence-sensitive updating.
