import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const canonicalPath = resolve(root, "PROMPTING.md");
const skillPath = resolve(root, "skills", "prompting", "SKILL.md");
const referencesPath = resolve(root, "skills", "prompting", "references");
const readmePath = resolve(root, "README.md");
const failures = [];

function read(path) {
  return readFileSync(path, "utf8").replace(/\r\n/g, "\n");
}

function expect(condition, message) {
  if (!condition) failures.push(message);
}

function stripFrontmatter(source) {
  const match = source.match(/^---\n[\s\S]*?\n---\n+/);
  if (!match) {
    failures.push("SKILL.md frontmatter is missing or malformed");
    return source;
  }
  return source.slice(match[0].length);
}

function h2Chunks(source, file) {
  const matches = [...source.matchAll(/^## .+$/gm)];
  return matches.map((match, index) => ({
    heading: match[0],
    file,
    text: source
      .slice(match.index, matches[index + 1]?.index ?? source.length)
      .trimEnd(),
  }));
}

const canonical = read(canonicalPath);
const skill = read(skillPath);
const skillBody = stripFrontmatter(skill);
const readme = read(readmePath);
const referenceNames = readdirSync(referencesPath)
  .filter((name) => name.endsWith(".md"))
  .sort();
const referenceSources = new Map(
  referenceNames.map((name) => [name, read(resolve(referencesPath, name))]),
);

const canonicalChunks = h2Chunks(canonical, "PROMPTING.md");
const packagedChunks = [
  ...h2Chunks(skillBody, "skills/prompting/SKILL.md"),
  ...[...referenceSources].flatMap(([name, source]) =>
    h2Chunks(source, `skills/prompting/references/${name}`),
  ),
];

expect(canonicalChunks.length === 26, `expected 26 canonical H2 sections, found ${canonicalChunks.length}`);

for (const canonicalChunk of canonicalChunks) {
  const matches = packagedChunks.filter((chunk) => chunk.heading === canonicalChunk.heading);
  expect(matches.length === 1, `${canonicalChunk.heading} must occur exactly once in the package; found ${matches.length}`);
  if (matches.length === 1) {
    expect(matches[0].text === canonicalChunk.text, `${canonicalChunk.heading} differs from the canonical source`);
  }
}

for (const packagedChunk of packagedChunks) {
  expect(
    packagedChunk.heading === "## Load references" ||
      canonicalChunks.some((chunk) => chunk.heading === packagedChunk.heading),
    `${packagedChunk.file} contains unexpected section ${packagedChunk.heading}`,
  );
}

const canonicalPreamble = canonical.slice(0, canonical.indexOf("## ")).trimEnd();
const skillPreamble = skillBody
  .slice(0, skillBody.indexOf("## "))
  .replace(/^# PROMPTING\.md ruleset$/m, "# PROMPTING.md")
  .trimEnd();
expect(skillPreamble === canonicalPreamble, "SKILL.md preamble differs from the canonical source beyond the allowed title change");

const section21 = packagedChunks.find((chunk) => chunk.heading === "## 21. Required audit before delivery");
expect(section21?.file === "skills/prompting/SKILL.md", "section 21 must be in SKILL.md so the mandatory audit cannot be skipped by reference retrieval");
expect(!existsSync(resolve(referencesPath, "required-audit.md")), "obsolete references/required-audit.md must be removed after section 21 moves into SKILL.md");

const section20 = packagedChunks.find((chunk) => chunk.heading === "## 20. Surface-specific overlays");
expect(section20?.file === "skills/prompting/SKILL.md", "section 20 must be in SKILL.md because selecting a target surface is required for every artifact");
expect(!existsSync(resolve(referencesPath, "surface-overlays.md")), "obsolete references/surface-overlays.md must be removed after section 20 moves into SKILL.md");

const section17 = packagedChunks.find((chunk) => chunk.heading === "## 17. Design evaluation before optimization");
const section18 = packagedChunks.find((chunk) => chunk.heading === "## 18. Separate execution, audit, repair, and verification");
const section19 = packagedChunks.find((chunk) => chunk.heading === "## 19. Revise from observed failures");
expect(section17?.file === "skills/prompting/references/evaluation.md", "section 17 must have an independently routable evaluation reference");
expect(section18?.file === "skills/prompting/references/revision.md", "section 18 must be in the revision reference");
expect(section19?.file === "skills/prompting/references/revision.md", "section 19 must be in the revision reference");
expect(!existsSync(resolve(referencesPath, "evaluation-and-revision.md")), "obsolete combined evaluation-and-revision reference must be removed");

const routedReferences = [...skill.matchAll(/`references\/([^`]+\.md)`/g)]
  .map((match) => match[1])
  .sort();
expect(
  JSON.stringify(routedReferences) === JSON.stringify(referenceNames),
  `router/reference mismatch: router=[${routedReferences.join(", ")}], files=[${referenceNames.join(", ")}]`,
);

expect(
  readme.includes("The other fifteen numbered sections sit in eleven files under `references/`."),
  "README must distinguish the fifteen routed sections from the eleven reference files",
);

const recordGroups = [
  [
    "Missing fact or domain knowledge", "Wrong source selected", "Genuine scope overlap",
    "Ambiguous applicability", "Wrong default judgment", "Skipped action", "Wrong-time action",
    "Repeated question or forgotten choice", "Generic filler under missing information",
    "Wrong abstraction level", "Invalid machine structure", "Semantically invalid output",
    "Unsafe or unauthorized action", "Late-session omission", "Excessive activation",
    "Context overload", "Instruction-density failure", "Source/render mismatch",
    "Parse success mistaken for task success", "Presentation syntax with no operational job",
    "Stale local policy", "Repeated attempted fix",
  ],
  [
    "Goal, judgment, tone, or tradeoff", "Auditable action or result",
    "Exact structure or typed input", "Required order", "Access or side-effect boundary",
    "Irreversible or external action", "Mandatory validation",
  ],
  [
    "Durable instructions", "Selected context", "Intermediate work state",
    "AI-to-AI handoff", "User-facing answer",
  ],
  [
    "Duplicate proposition", "State refresh after displacement",
    "Boundary interlock before a critical action", "Repair that supersedes earlier state",
    "Same intention without action or new evidence",
  ],
  [
    "Failure", "Surface", "Configuration", "Cause", "Proposed mechanism",
    "Counter-cost", "Evaluation", "Falsifier",
  ],
];

for (const [index, line] of canonical.split("\n").entries()) {
  for (const group of recordGroups) {
    const labels = group.filter((label) => line.includes(`${label}:`));
    expect(labels.length <= 1, `PROMPTING.md:${index + 1} collapses multiple records onto one line: ${labels.join(", ")}`);
  }
}

if (failures.length > 0) {
  console.error("PROMPTING.md package verification failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`PROMPTING.md package verification passed (${canonicalChunks.length} canonical sections, ${referenceNames.length} routed references).`);
