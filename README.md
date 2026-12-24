# JSONL Object Filter

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bento14/jsonl-object-filter-e64297e7/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bento14/jsonl-object-filter-e64297e7/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program (`main.ts`, standard library only) that filters JSON
Lines, keeping only the lines that are a single RFC 8259 JSON object.
Kept lines are written byte for byte as read, in input order, each
followed by one LF; arrays, strings, numbers, booleans, null, malformed
JSON and blank lines are dropped.

Run it with a file path argument to filter to standard output, or with
no argument to read the case file from `MAKEFUN_INPUT_DIR` (fallback
`/input`) and write the answer to `MAKEFUN_OUTPUT_DIR` (fallback
`/output`).

Entry for the make.fun bounty
[First to pass: JSONL object filter in Node 22](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7).
