// The World — Friday 4 December 2026.
// Copies the bundled front-page image into the grader's output directory
// and checks it against the competition's gate before handing it over.
// Standard library only: no network, no fonts, no image libraries.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Everything the gate cares about, in one place so a later tweak has a
// single home. The bundled image is part of this repository, so the run
// below never touches the network.
const gate = {
  bundledName: "entry.png",
  emittedName: "entry.png",
  maxBytes: 1024 * 1024,
  maxWidth: 1024,
  maxHeight: 1024,
  // The eight bytes every PNG file starts with.
  pngSignature: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
} as const;

type GateProblem = string;

function here(): string {
  // The directory this file lives in; the bundled image sits next to it.
  return fileURLToPath(new URL(".", import.meta.url));
}

function outputDirectory(): string {
  const wanted = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  return resolve(wanted);
}

function pngDimensions(bytes: Buffer): { width: number; height: number } | null {
  // A PNG's first chunk is IHDR: 4-byte length, "IHDR", then width and
  // height as big-endian uint32s at offsets 16 and 20.
  if (bytes.length < 24) return null;
  if (bytes.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// Returns every gate violation found, so a bad image fails loudly with a
// full report instead of dying on the first problem.
function validate(bytes: Buffer): GateProblem[] {
  const problems: GateProblem[] = [];
  if (bytes.length > gate.maxBytes) {
    problems.push(`image is ${bytes.length} bytes, over the ${gate.maxBytes} limit`);
  }
  const signatureOk = gate.pngSignature.every((b, i) => bytes[i] === b);
  // A JPEG renamed to .png fails here, before any size check can pass it.
  if (!signatureOk) problems.push("bytes do not start with the PNG signature");
  const dims = pngDimensions(bytes);
  if (dims === null) {
    problems.push("could not read PNG dimensions from the IHDR chunk");
  } else {
    if (dims.width > gate.maxWidth) problems.push(`width ${dims.width} exceeds ${gate.maxWidth}`);
    if (dims.height > gate.maxHeight) problems.push(`height ${dims.height} exceeds ${gate.maxHeight}`);
  }
  return problems;
}

function fail(problems: GateProblem[]): never {
  for (const p of problems) console.error(`gate: ${p}`);
  process.exit(1);
}

function main(): void {
  const sourcePath = join(here(), gate.bundledName);
  if (!existsSync(sourcePath)) fail([`bundled image missing: ${sourcePath}`]);

  const payload = readFileSync(sourcePath);
  const sourceProblems = validate(payload);
  if (sourceProblems.length > 0) fail(sourceProblems);

  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const targetPath = join(outDir, gate.emittedName);
  copyFileSync(sourcePath, targetPath);

  // Re-read what landed on disk and validate that copy too, so a partial
  // write can never slip through as a success.
  const emitted = readFileSync(targetPath);
  const emittedProblems = validate(emitted);
  if (emittedProblems.length > 0) fail(emittedProblems);
  if (!emitted.equals(payload)) fail(["emitted image differs from the bundled image"]);

  const dims = pngDimensions(emitted)!;
  const onDisk = statSync(targetPath).size;
  console.log(
    `wrote ${targetPath} (${dims.width}x${dims.height}, ${onDisk} bytes) — gate passed`,
  );
}

main();
