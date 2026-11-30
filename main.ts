// Cutest Dog Picture Showdown — entry program.
//
// Writes one AI-generated cute dog portrait to /output/entry.png.
// The image is shipped in this repository (assets/dog.png) and copied
// byte-for-byte, so every run produces byte-identical output:
// deterministic by construction, no network, no randomness, no secrets.
// v2 image: puppy peeking over a wooden edge, paws resting on it, a tiny
// autumn leaf on its head — a fresh framing for the originality criterion.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "dog.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`wrote ${dest}`);
