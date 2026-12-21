# Next steps

Open work for Pass the Aux, one line each. Delete a line when it's done.
Sprint detail lives on the Notion scrum board (see CLAUDE.md).

Prod runs `:5215946` since 2026-12-19 (rollback `:46d8ba1`).

- Play a real set on prod: automix through 3+ transitions in a background tab (starts at the orange mix-out marker, tempo glides back after each), Fade to next on gridded tracks, mix-in cue on the lined-up track.
- Soundboard: listen on prod to the CC0 airhorn, siren and Inception pads and the Siren FX (wired in #65; levels were matched by measurement only).
- Party sessions (#60): on the next deploy, vote as a guest first, then check the DJ still sees `▲ n` and the guest VOTED after the restart.
- Desktop crowd sync (#80, live since 2026-11-20): share a party on prod with automix off, play by hand and request a track from the crowd page with a name (lands in the queue with the name, crowd shows Now Playing).
- HeatWave maintenance check (#73 DB-outage fix, #89 MySQL over TLS): the next window is Tue 2027-01-12 03:29 UTC (04:29 Brussels, MySQL down about 04:45 to 05:00), the first one since TLS went live. After it, check the pod has 0 restarts, its logs show `library sweep: could not list users` and then carry on, and login works (cold auth cache on mysql2 3.26+). Check before the next deploy: `kubectl logs` keeps only the current container.
