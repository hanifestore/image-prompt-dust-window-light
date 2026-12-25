# Dust in the Window Light

[![make.fun · u-jackxyz72-one-image-prompt-that-always-works-5bffd438](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/hanifestore/image-prompt-dust-window-light/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/hanifestore/image-prompt-dust-window-light/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

Entry for the make.fun bounty
[One Image Prompt That Always Works](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
(slug `u-jackxyz72-one-image-prompt-that-always-works-5bffd438`, $2 total,
3 paid places, FREE entry, deadline 26 Dec 2026 17:00 WIB).

## The entry

> Candid 35mm photo, subject mid-task in its usual place, low dusty window light, lived-in clutter
> dust motes hanging in the slanting light

137 characters total across exactly two lines. The kit gate caps the
whole `entry.txt` at 1-140 characters, so the prompt line and the
forced-detail line share that budget. The prompt is subject-agnostic
(mid-task, its usual place) and leans on concrete nouns instead of
generic quality words; the detail it forces is the dust motes in the
slanting window light.

## How it works

`main.ts` (Node, program/v1) writes those two lines to
`/output/entry.txt` (with a local `./output` fallback via
`MAKEFUN_OUTPUT_DIR`), self-checking the 1-140 total gate, the
two-line shape, and the no-generic-quality-words rule before writing.
