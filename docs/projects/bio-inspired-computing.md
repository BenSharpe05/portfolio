# Training an AI with a swarm (Biologically Inspired Computation, F20BC)

Page: `/work/bio-inspired-computing/`. Built 2026-12-19.

## Decisions Ben made

- Year 2026 (handed in 27 November 2026). Pair coursework.
- Ben's part: the neural network, the coupling (particle to network) and the experiments, plus the
  report; his partner built the swarm (PSO). The page does **not** name the partner.
- The code was generated with AI help and then tested and fixed; Ben said the page can mention this
  but needn't, so it is left out.
- No grade or mark on the page.
- Code stays private: never commit or link it. The page shows results only.

## Where the data came from

`src/data/bio-inspired-computing/results.ts`, copied by hand from the `results/*.csv` tables in the
coursework repo (zip in the project files, `Projects/BIC CW/`) and the report's tables:

- Race curves: `q2_budget_history.csv` (`swarm20_iter25`, the baseline) and
  `q2_random_baseline_history.csv` (recorded every 10 tries; every second value kept). These are
  mean best **training** accuracy over 50 runs; the test figures (97.8% vs 93.0%) are in the caption.
- Findings: test accuracy from the report's Tables 3, 4 and 5.
- The dots in the race and the overview are an illustration (a 2D swarm worked out at build time),
  said so on the page; the real search has 31 dimensions.
