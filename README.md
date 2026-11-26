# Funniest Lost Sock Status Update
[![make.fun · u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/dikadavidsatu/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/dikadavidsatu/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)

Entry for make.fun's **Funniest Lost Sock Status Update** ($2, free entry).

## The status update

> Day 43: sock still missing. Its partner just changed its relationship status to 'it's complicated.' The dryer, our only witness, is humming like it knows where the body is.

One line, 172 characters. It is built in three beats: a deadpan missing-persons dateline ("Day 43") that treats a sock like an ongoing case; a turn into social-media language, where the surviving sock updates its *relationship status* — a status update inside the status update — to the cliché "it's complicated," which is also literally true; and a noir closing image that casts the dryer, the only witness to the disappearance, as a suspect humming like it knows where the body is. No explanation follows the punchline.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program assembles the line from its three beats, validates it against the competition gate (a single line of 1–200 characters, not only whitespace), prints it to stdout, and writes it to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR`. It is deterministic: every run produces exactly the same line.

## License

MIT — see [LICENSE](LICENSE).
