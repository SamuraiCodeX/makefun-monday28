// Following Snooze Orders
// Monday's mischief is recorded in a ledger, checked, and exported once.
import * as fileSystem from "node:fs";
import * as pathTools from "node:path";

const ENTRY_LIMIT = { minimum: 1, maximum: 160 } as const;
const ENTRY_BASENAME = "entry.txt";
const DEFAULT_OUTPUT_ROOT = "/output";

type LedgerStage = "alarm" | "keys" | "promotion" | "defence";

interface LedgerEntry {
  readonly stage: LedgerStage;
  readonly wording: string;
}

const MONDAY_LEDGER: readonly LedgerEntry[] = [
  { stage: "alarm", wording: "Monday ate my alarm," },
  { stage: "keys", wording: "hid my keys in yesterday's jeans," },
  { stage: "promotion", wording: "and promoted my snooze button to manager" },
  { stage: "defence", wording: "— I was just following orders." },
];

class EntryValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`invalid Monday entry: ${issues.join(" | ")}`);
    this.name = "EntryValidationError";
    this.issues = issues;
  }
}

function renderLedger(ledger: readonly LedgerEntry[]): string {
  const orderedWording: string[] = [];
  for (const record of ledger) {
    orderedWording.push(record.wording);
  }
  return orderedWording.join(" ");
}

function collectIssues(text: string): string[] {
  const issues: string[] = [];

  switch (true) {
    case text.length < ENTRY_LIMIT.minimum:
      issues.push("entry is empty");
      break;
    case text.length > ENTRY_LIMIT.maximum:
      issues.push(`entry has ${text.length} characters, limit is ${ENTRY_LIMIT.maximum}`);
      break;
    default:
      break;
  }

  if (/[\r\n]/.test(text)) {
    issues.push("entry must occupy exactly one line");
  }
  if (text.startsWith(" ") || text.endsWith(" ")) {
    issues.push("entry must not start or end with a space");
  }

  return issues;
}

function exportEntry(text: string): void {
  const issues = collectIssues(text);
  if (issues.length !== 0) {
    throw new EntryValidationError(issues);
  }

  const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_ROOT;
  fileSystem.mkdirSync(outputRoot, { recursive: true });
  const targetPath = pathTools.join(outputRoot, ENTRY_BASENAME);
  fileSystem.writeFileSync(targetPath, text, "utf8");
}

const renderedEntry = renderLedger(MONDAY_LEDGER);
exportEntry(renderedEntry);
console.log(`${renderedEntry} [${renderedEntry.length} characters]`);
