[![make.fun](https://img.shields.io/badge/make.fun-Cutest%20Dog%20Picture%20Showdown-blue)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green.svg)](https://nodejs.org)

# Cutest Dog Picture Showdown — entry

One AI-generated cute dog portrait, entered in the
[Cutest Dog Picture Showdown](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
on [make.fun](https://make.fun).

## The picture

A golden retriever puppy peeking over a light wooden edge, front paws
resting on it, a tiny orange autumn leaf resting on its head — head tilted,
huge dark glossy eyes on the camera, warm golden-hour light on a clean
cream background. One clear subject, no text, no watermark, no caption.
The portrait stands on its own as an image.

## How it runs

`main.ts` (Node ≥ 22.18) copies the bundled image `assets/dog.png` to
`/output/entry.png`, byte-for-byte. No network, no randomness, no secrets —
every run produces identical output.

```sh
node main.ts
```

Output: `/output/entry.png` — PNG, 1024×1024, under 1 MiB.

## License

MIT — see [LICENSE](LICENSE).
