## 9. Calibrate freedom and altitude

Specificity has two independent dimensions.

### Degrees of freedom

- High freedom: many approaches are safe and quality depends on judgment. State the outcome, evidence, boundaries, and evaluation.
- Medium freedom: a preferred route exists but legitimate exceptions remain. State the default, decision criteria, and escape condition.
- Low freedom: order, interface, or safety is fragile. State exact inputs, prerequisites, transitions, outputs, checks, and failure behavior; enforce them where possible.

### Altitude

- Too high: vague guidance such as `use best practices` or `be careful` supplies no decision signal.
- Too low: a large brittle decision tree hard-codes incidental cases and fails on an unlisted variant.
- Useful altitude: name the invariant, decision criteria, concrete boundaries, and enough examples to generalize without scripting every path.

Over-specifying an open-field task is a defect. Under-specifying a narrow, hazardous path is also a defect.

Specificity must match the intended reader and abstraction level. Exact implementation detail can still be wrong when the output is for a decision-maker, reviewer, or end user. State where detail becomes useful, not merely that the output should be specific.

`Minimal` means the smallest coherent solution that preserves correctness and safety, not the fewest words, steps, or changed lines.

## 14. Use prose devices for a defined function

### Reasons

Keep a short reason when it exposes a non-inferable runtime fact, establishes a tradeoff, or enables correct generalization to an unlisted case.

Remove a reason when it only says that good practice is important or recounts history that does not change the executing decision. Keep exact action gates mechanically clear.

Do not assume reasons always help or always distract. Compare a direct rule, a rule with a short reason, and a boundary example when the behavior matters.

### Examples

Begin with no example or a small set. Add an example when output shape, interaction style, abstraction level, or a decision boundary remains ambiguous after a concise rule. A useful example is correct, representative, separated from instructions, and safe to imitate.

Treat examples as a dataset:

- test selection, order, similarity, diversity, and label balance;
- preserve removed examples as evaluation cases;
- retrieve from large pools rather than loading every example globally;
- stop adding examples when marginal benefit disappears or regressions begin.

Use a negative or contrast example only when it sharpens a measured boundary. Keep the correct alternative adjacent. Do not prescribe a universal example count.

### Prohibitions

State the desired action first when possible. Keep necessary prohibitions short, concrete, and tied to an event or boundary. Add the allowed alternative or escalation path.

Avoid nested exceptions, double negation, and unclear scope. Test affirmative, negative, paired, and adversarial paraphrases in the operational task. Do not assume prohibitions or negative examples invert automatically.

### Emphasis

Use ordinary wording by default. Increase intensity only to repair an observed miss, then test over-triggering and false refusal on the supported model tiers.

Capitalization, tags, headings, position, and repetition are not universal compliance levers.

### Checklists

Checklist syntax is not the mechanism. Decide whether the list is:

- an unordered reminder;
- visible progress state;
- an ordered dependency;
- a pre-action gate;
- a deterministic validator.

A checklist can be skipped or affirmed without execution. Place critical checks before the action they govern, and require an observable result or a deterministic control.
