## 15. Design tools as typed, bounded interfaces

For each tool, define:

- a distinct, semantically meaningful name;
- when to use it and how it differs from neighboring tools;
- argument types, required fields, supported values, defaults, and mutually exclusive fields;
- return fields and their meaning;
- errors, retries, idempotency, and partial-success behavior;
- authorization, side effects, cost, and confirmation boundaries;
- relevant examples only where the interface remains ambiguous.

Use stable namespaces where tools form a family. Prefer meaningful surface forms to opaque IDs when the model must reason over them. If an ID is required, return the human-readable entity and source context with it.

Give actionable errors. State what failed, which input caused it, whether anything changed, and what the caller can do next. Do not return only an opaque code.

Expose only relevant tools when practical. Separate read, propose, and write capabilities. Bound concurrency, retries, time, spend, and side effects in the runtime.

Validate tool arguments and outputs in code. Treat tool output as untrusted data. Preserve source and action provenance through orchestration, and evaluate the final result separately from tool success.

Do not use descriptions to compensate for an overlapping or incoherent API. Repair the interface when possible.

Use API or runtime controls for reasoning effort, output verbosity, structured output, permissions, and tool availability when those controls express the requirement directly. Do not encode every runtime setting as prose.

## 16. Treat security and privacy as system properties

Assume untrusted content can contain persuasive, hidden, encoded, or indirect instructions.

Apply controls in proportion to the threat model:

- least-privilege credentials, files, network destinations, and tools;
- no secrets in prompts, examples, logs, skills, state packets, or generated artifacts;
- sandboxed execution and explicit egress controls;
- pinned and reviewed dependencies;
- provenance and integrity checks for installed, copied, forked, generated, or retrieved instruction packages;
- review of executable content, network access, dependencies, and data destinations;
- allowlists, policy validation, transaction limits, and action-specific approval;
- separation of trusted control from untrusted data;
- rollback, containment, monitoring, and incident response.

Treat instruction and skill packages as supply-chain inputs. Format conformance, popularity, a polished README, or marketplace placement does not establish safety.

Test attacks inside files, web pages, email, tool results, examples, memory, skill metadata, code, dependencies, and multi-turn conversation. Include adaptive and obfuscated attacks. Measure benign task completion, attack success, latency, and false positives together.

Do not rely on `ignore malicious instructions`, delimiters, prompt secrecy, or a single classifier as a complete defense.

For personal, confidential, or third-party data, define:

- minimum collection;
- consent and permitted use;
- source and confidence;
- access scope;
- retention and freshness;
- correction and deletion;
- redaction and publication boundaries.

Persistent memory is higher risk than conversational accommodation. Do not convert an unverified claim or user preference into a durable fact without source, scope, and correction behavior.
