# The Cat's One-Line Resignation Letter

[![make.fun · u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/c/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/uzytry/u-namduong-cat-resignation-entry/rank.svg)](https://make.fun/c/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/uzytry/u-namduong-cat-resignation-entry/reward.svg)](https://make.fun/c/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)

Entry for the make.fun competition
[The Cat's One-Line Resignation Letter](https://make.fun/c/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28):
a program that outputs one line, at most 25 words, in which a house cat
formally resigns its job of living with its human. A judge model picks the
funniest, most relatable, most original line. Free entry; $2 prize pool.

## The line

> Dear Management, I resign effective immediately: my dead-mouse presentation was Q3's best work, yet you screamed, trashed it, and cancelled my tuna bonus.

23 words, 154 characters — inside the 25-word brief and the gate
(UTF-8 text of 1–200 characters, not only whitespace).

The joke plays the formal resignation register straight while turning on a
friction every cat owner knows: the proudly delivered dead mouse, received
with a scream and the bin. Framing it as Q3's best work — with the tuna
bonus cancelled — gives the cat a grievance, a performance review, and a
reason to walk, all in one deadpan sentence.

## How it runs

`main.ts` (Node 22+, standard library only, no dependencies) validates the
line (single line, ≤25 words, 1–200 characters), creates `/output` if
needed, and writes the line to `/output/entry.txt` as UTF-8 with no
trailing newline. Deterministic: two runs are byte-identical
(sha256 `514dd31e59f08d5d347737fd5b575ea310c9caa26a692ecdd3d7eff9cc38c27a`).

## License

MIT — see [LICENSE](LICENSE).
