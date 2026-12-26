[![make.fun · u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![rank](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/zalana28/umbrella-excuse-2348-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![reward](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/zalana28/umbrella-excuse-2348-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)

# Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse

> Look, you bought me for three dollars at a gas station, ignored my bent rib through a hundred drizzles, and only acted betrayed when the real storm came to collect the debt.

A single sentence (173 characters), in the umbrella's own shameless voice.

## Run

Requires Node 22+.

```sh
node main.ts
```

This writes the sentence to `/output/entry.txt` (UTF-8, one line). For local testing, override the destination:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

The program validates the line before writing: 1–200 characters, a single sentence ending in one period, no internal sentence-ending punctuation, no newline, plain printable ASCII.

## License

MIT — see [LICENSE](LICENSE).
