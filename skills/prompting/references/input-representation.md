## 12. Separate information structure from presentation syntax

Apply this section to input the model receives. Do not transfer it mechanically to the format of the model's answer, literal task data, or a source file whose loader requires particular syntax. Richer markup in an authoring or reference source is a format choice; warrant it separately for any markup that reaches the model.

Each optional syntax class receives one of five treatments: preserve as required interface syntax, keep as information-bearing structure, replace with a simpler carrier, remove, or test on the deployed configuration before adopting.

Use semantic plain text as the portable baseline for AI-facing prose: short descriptive labels, stable line boundaries, one independent rule or record per line, and only the syntax that carries a real relation or satisfies an interface.

### Preserve interface syntax

Preserve native message roles, model control tokens, parsed metadata and frontmatter, import directives, tool and schema definitions, and every other token consumed by the API, loader, parser, or harness. Use typed role fields instead of headings that merely say `System` or `Developer`, and instead of fabricated multi-turn transcripts embedded in a single message.

Preserve source material verbatim when its syntax is part of the task. Removing Markdown from a Markdown review, normalizing whitespace in a document-structure task, or rewriting code and data while simplifying the surrounding prompt changes the input rather than its presentation.

### Keep information-bearing structure

Keep labels, line boundaries, order, precedence, exact literals, source boundaries, and stable identifiers when they make a task relation recoverable. Use numbering for sequence, precedence, or cross-reference, not decoration.

Guideline: Treat soft wrapping inside one paragraph as source presentation, not as an information-bearing line boundary. Never insert a wrap inside an exact literal. Where source wrapping reaches the model, a loader, literal-data, information-structure, or matched-evaluation justification warrants keeping it; otherwise remove it from the rendered input.

Keep a table when the data is genuinely rectangular, every row follows the same schema, and the task depends on row-column relations. Treat the table notation as a separate choice. A Markdown pipe table is not the automatic default.

### Replace presentation-only syntax

Remove or simplify syntax that serves only visual presentation unless the deployed configuration has earned it through evaluation. Common candidates include decorative heading hashes, bold or capital letters used as control, italics or strikethrough, horizontal rules, ornamental blockquotes, repeated punctuation, deep list nesting, redundant bullets, alignment spaces, tabs, repeated blank lines, link markup whose label adds no meaning, comments intended to be hidden, and fences around ordinary prose.

Replace prose-heavy policy tables with repeated labeled records such as `Condition`, `Action`, and `Exception`. Keep key-value records when names and values are genuinely paired. Replace arbitrary JSON or YAML wrappers around prose with labeled text. Retain serialization when the data is natively structured or a parser validates it.

When only provenance or retrieval matters, prefer an explicit `Source` field over link markup whose label duplicates the address. Keep a descriptive link when its label carries needed meaning or the harness resolves it as an interface.

Use code fences for literal code, markup, logs, or raw text when typed fields are unavailable. Use inline quoting for exact identifiers or strings, not emphasis. Use a small set of consistent XML tags only when variable or nested components otherwise remain ambiguous. Treat bullets, XML, table notation, fences, inline quoting, and custom delimiters as deployment choices, not universal winners.

Comments are not hidden from a model unless verified preprocessing removes them. Delimiters, headings, fences, and tags can communicate boundaries; they do not create authority, isolation, or security.

### Evaluate the rendered input

Keep semantic components separable from rendering when the system permits it. Save the exact role-tagged messages after templates, imports, variable expansion, parsing, and role splitting. Count tokens with the deployed tokenizer and evaluate at that boundary, not only on the authored file.

For a syntax comparison, freeze the words, literals, instruction order, native roles, line boundaries, task data, examples, tools, model settings, answer contract, output parser, and constrained-decoding settings. Change one syntax feature at a time. Report loader and answer-parser success separately from semantic correctness.

Keep an optional marked-up form only when repeated evaluation shows a stable, practically material benefit after cost and failure risk are included. If matched variants are behaviorally equivalent, choose the simpler or cheaper form. Keep the result bound to the tested model, harness, task, and rendered-input configuration.
