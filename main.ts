// SPDX-License-Identifier: MIT
//
// Funniest Lost Sock Status Update
// --------------------------------
// Competition: u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce
//
// What this program does
// ----------------------
// It produces exactly one line: a status update about a lost sock, written
// as the kind of post the sock's owner would put on a social feed while the
// search drags on. The line is printed to stdout and also written, on its
// own, into `entry.txt` inside the directory named by the MAKEFUN_OUTPUT_DIR
// environment variable, which is where the program/v1 harness looks for it.
//
// Why a program at all, for one fixed line?
// ------------------------------------------
// The competition is a program/v1 harness: the grader runs this file twice
// in a fresh sandbox and gates whatever it produces. So the line cannot just
// sit in a text file in the repo; the program has to produce it, and it has
// to prove to itself -- before emitting anything -- that the line satisfies
// the published gate:
//
//   * it is UTF-8 text,
//   * it holds between 1 and 200 characters,
//   * it is not only whitespace,
//   * it is a single line (no embedded newline).
//
// If any of those checks fails the program exits non-zero and writes
// nothing, because an invalid entry is never judged and takes no prize. A
// loud failure here is far better than a silent invalid entry on the board.
//
// How the joke itself is built
// ----------------------------
// A "status update" is a specific comic form, so the line is assembled from
// three named beats that mirror how a real running status thread escalates:
//
//   * DATELINE  -- the deadpan case-file opening: how long the sock has
//                  been gone. The comedy starts with the mismatch between
//                  the grave, missing-persons tone and the trivial victim.
//   * PARTNER   -- the turn into social-media language: the surviving sock
//                  updates its *relationship status*, which is the joke's
//                  namesake move -- a status update inside the status
//                  update -- and it lands because everyone recognises the
//                  "it's complicated" cliché instantly.
//   * WITNESS   -- the closing noir beat: the dryer, the only witness to
//                  the disappearance, "humming like it knows where the
//                  body is". The mock-crime framing retroactively turns
//                  the whole laundry mishap into a whodunit, and the line
//                  ends on that image with no explanation after it.
//
// The three beats are joined by single spaces and the result is checked
// against the gate before it is emitted, so the line the judge reads is the
// line this file assembles, character for character, every run.

// ---------------------------------------------------------------------------
// Gate constants -- the published gate, written out as named values so the
// checks below read as the rules themselves rather than magic numbers.
// ---------------------------------------------------------------------------

/** Maximum characters the gate allows in the entry line (inclusive). */
const MAX_CHARS = 200;

/** Minimum characters the gate allows in the entry line (inclusive). */
const MIN_CHARS = 1;

/** Name of the single file this program writes into the output directory. */
const OUTPUT_FILENAME = "entry.txt";

/** Name of the environment variable that names the output directory. */
const OUTPUT_DIR_ENV = "MAKEFUN_OUTPUT_DIR";

// ---------------------------------------------------------------------------
// The status update, in three beats: dateline, partner, witness.
// ---------------------------------------------------------------------------

/**
 * The dateline. Six words of pure case-file deadpan. "Day 43" does the heavy
 * lifting: nobody files a day count for a sock unless the loss has quietly
 * become the biggest ongoing story in their life, and that disproportion is
 * the first laugh. The number is specific on purpose -- a vague "still
 * missing" is a complaint; a day count is a saga.
 */
const DATELINE = "Day 43: sock still missing.";

/**
 * The partner beat. The surviving sock is treated as a person in a
 * relationship, and the relationship is described in the exact vocabulary of
 * a social-media profile: it "changed its relationship status". The punch
 * word is the cliché "it's complicated", which is funny twice over -- it is
 * what people pick when a relationship is failing, and here it is literally
 * true, because one half of the couple has vanished into the laundry void.
 */
const PARTNER =
  "Its partner just changed its relationship status to 'it's complicated.'";

/**
 * The witness beat, and the closing image. Every lost-sock story has exactly
 * one suspect: the dryer, which was alone with the victim. Casting it as a
 * witness who "is humming like it knows where the body is" gives the line a
 * noir ending -- the humming is both what dryers actually do and, in crime
 * language, the sound of someone acting innocent. The joke stops there; a
 * status update that explains itself afterwards would ruin the deadpan.
 */
const WITNESS =
  "The dryer, our only witness, is humming like it knows where the body is.";

// ---------------------------------------------------------------------------
// Status update assembly
// ---------------------------------------------------------------------------

/**
 * Join the three beats into the finished one-line status update.
 *
 * The beats are stored separately so the structure of the joke (case file,
 * then social cliché, then noir suspect) stays visible in the source, and so
 * a future edit can retime any single beat without touching the others. The
 * join is a single space: the dateline and the partner beat each end with
 * their own full stop, and the witness beat carries the final full stop, so
 * the assembled text reads as three crisp sentences on one line -- exactly
 * the rhythm of a real status post.
 */
function buildStatusUpdate(): string {
  return `${DATELINE} ${PARTNER} ${WITNESS}`;
}

// ---------------------------------------------------------------------------
// Gate validation
// ---------------------------------------------------------------------------

/**
 * Count characters the way the gate does: by Unicode code point, not by
 * UTF-16 code unit and not by byte. Spreading the string into an array
 * splits it on code points, so an emoji or any other astral character counts
 * as one character, exactly as a human counting the line would count it.
 * (This line is plain ASCII, so the distinction is academic here, but the
 * counter should be right for the rule, not just for this one line.)
 */
function countChars(text: string): number {
  return [...text].length;
}

/**
 * True when the text is a single line: it contains no line feed and no
 * carriage return anywhere. A status update that wraps onto a second line
 * is a different entry, and the gate's "one line" reading would fail it.
 */
function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

/**
 * True when the text is more than whitespace. A file of spaces would pass a
 * bare length check, so the gate explicitly refuses it; check for it here
 * rather than trusting the length range alone.
 */
function hasNonWhitespace(text: string): boolean {
  return text.trim().length > 0;
}

/**
 * Check the finished status update against every clause of the published
 * gate and return the list of violations found. An empty list means the
 * line is valid and may be emitted. Returning the violations (instead of
 * throwing on the first one) makes a failure self-describing: the error
 * message names every rule the line broke, which is what you want when
 * debugging a rejected entry instead of a bare "invalid".
 */
function validateStatusUpdate(line: string): string[] {
  const violations: string[] = [];
  const length = countChars(line);

  if (length < MIN_CHARS) {
    violations.push(
      `too short: ${length} characters, gate requires at least ${MIN_CHARS}`,
    );
  }
  if (length > MAX_CHARS) {
    violations.push(
      `too long: ${length} characters, gate allows at most ${MAX_CHARS}`,
    );
  }
  if (!hasNonWhitespace(line)) {
    violations.push("only whitespace: gate requires non-whitespace content");
  }
  if (!isSingleLine(line)) {
    violations.push("more than one line: the entry must be a single line");
  }

  return violations;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Resolve the output directory from the environment.
 *
 * The harness hands the program its output directory through
 * MAKEFUN_OUTPUT_DIR, and the program must write there -- never to a
 * hardcoded `/output/entry.txt`. Reading the directory from the environment
 * is what makes the same program work in the grading sandbox, in a local
 * test run, and anywhere else the harness points it. If the variable is
 * missing or empty, that is a configuration error: fail loudly instead of
 * guessing a directory and writing the entry where nobody will grade it.
 */
function resolveOutputDir(): string {
  const dir = process.env[OUTPUT_DIR_ENV];
  if (dir === undefined || dir.trim() === "") {
    throw new Error(
      `${OUTPUT_DIR_ENV} is not set: the harness must name the output directory`,
    );
  }
  return dir;
}

/**
 * Write the status update into the output directory as `entry.txt`.
 *
 * The file holds the line and nothing else -- no trailing commentary, no
 * second line. The directory is created first if it does not exist yet, so
 * a local run against a fresh path behaves exactly like the grader's run
 * against its empty output directory. Writing is the very last thing the
 * program does, after validation, so a line that fails the gate never
 * reaches the file the judge reads.
 */
function writeEntryFile(line: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, OUTPUT_FILENAME);
  writeFileSync(path, line, "utf8");
  return path;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/**
 * Build the status update, gate-check it, then emit it.
 *
 * Order matters: assemble, validate, and only then print and write. If
 * validation finds a violation, every violation is reported on stderr and
 * the process exits non-zero without printing the line or writing the
 * file -- a broken entry should fail the run honestly rather than slip an
 * invalid line past the gate. On success the line goes to stdout (so a
 * human running the program sees the joke) and to `entry.txt` in the
 * output directory (so the grader sees exactly the same joke). Both
 * outputs come from the same `line` value, so they can never drift apart.
 */
function main(): void {
  const line = buildStatusUpdate();

  const violations = validateStatusUpdate(line);
  if (violations.length > 0) {
    for (const violation of violations) {
      console.error(`gate violation: ${violation}`);
    }
    process.exit(1);
  }

  console.log(line);
  writeEntryFile(line);
}

main();
