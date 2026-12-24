// JSONL object filter: keep lines that are a single RFC 8259 JSON object,
// byte for byte, in input order; drop every other line.
//
// Grader channel: no argument, read the only file in MAKEFUN_INPUT_DIR
// (fallback /input) and write MAKEFUN_OUTPUT_DIR/<id>.out (fallback
// /output). Brief channel: one argument naming the file, answer on
// standard output. With neither, standard input is filtered to standard
// output.
//
// A line ends at LF and nowhere else, so the file is split on the byte
// 0x0A only: a CR stays part of its line, and a last line with no LF is
// still a line. Kept lines are the original bytes plus one LF; nothing
// is trimmed, reordered or re-escaped.
import fs from "node:fs";
import path from "node:path";

const LF = Buffer.from([0x0a]);

// JSON white space inside a line (LF cannot occur): space, tab, CR.
function isSpace(byte) {
  return byte === 0x20 || byte === 0x09 || byte === 0x0d;
}

// A line passes when the whole of it is one JSON value and that value is
// an object. Such a line's first non-space byte is "{" and its last is
// "}", so lines failing that are dropped without parsing; the rest are
// judged by JSON.parse, which takes exactly what the RFC 8259 grammar
// takes (duplicate keys, 1e400 and lone surrogate escapes included).
function isObjectLine(line) {
  let start = 0;
  let end = line.length;
  while (start < end && isSpace(line[start])) start++;
  while (end > start && isSpace(line[end - 1])) end--;
  if (start >= end || line[start] !== 0x7b || line[end - 1] !== 0x7d) {
    return false;
  }
  let value;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return false;
  }
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function filter(data) {
  const kept = [];
  let total = 0;
  let start = 0;
  while (start < data.length) {
    const nl = data.indexOf(0x0a, start);
    const end = nl === -1 ? data.length : nl;
    const line = data.subarray(start, end);
    if (isObjectLine(line)) {
      kept.push(line, LF);
      total += line.length + 1;
    }
    if (nl === -1) break;
    start = nl + 1;
  }
  return Buffer.concat(kept, total);
}

// Write every byte before exiting; a single write to a pipe may take
// only part of a large answer.
function writeAll(fd, buffer) {
  let offset = 0;
  while (offset < buffer.length) {
    offset += fs.writeSync(fd, buffer, offset, buffer.length - offset);
  }
}

const argPath = process.argv[2];
if (argPath !== undefined) {
  writeAll(1, filter(fs.readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  let names = null;
  try {
    names = fs
      .readdirSync(inputDir, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .sort();
  } catch {
    names = null;
  }
  if (names !== null && names.length > 0) {
    const name = names.find((candidate) => candidate.endsWith(".in")) ?? names[0];
    const id = name.endsWith(".in") ? name.slice(0, -3) : name;
    const answer = filter(fs.readFileSync(path.join(inputDir, name)));
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, id + ".out"), answer);
  } else if (names !== null) {
    // The input directory exists but holds no case file: still leave an
    // (empty) answer file rather than none.
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, "answer.out"), Buffer.alloc(0));
  } else {
    writeAll(1, filter(fs.readFileSync(0)));
  }
}
