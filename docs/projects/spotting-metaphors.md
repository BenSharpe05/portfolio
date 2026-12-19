# Spotting metaphors with AI (IB Extended Essay)

Page: `/work/spotting-metaphors/` (content `src/content/projects/spotting-metaphors.md`, demo
`src/components/demos/metaphors/`, data `src/data/spotting-metaphors/`).

## Decisions (Ben, 2026-12-19)

- Shown as a full project page, equal to the others. Year **2023**.
- The program was adapted from Sagar Ahire's open-source metaphor detector; Ben designed the
  experiment and wrote the test data. The page says so ("Adapting an open-source metaphor detector…").
- No grade on the page.
- Headline number: "92% of metaphors caught" (Jiang-Conrath's recall). Ben's CV says "92%
  accuracy", but the best overall accuracy in the essay is 74% (path distance); the page uses the
  accurate wording.

## Where the data came from

- The numbers in "How it's built" are from Tables 3 and 4 of the essay.
- `paths.json`: recomputed for this page (the essay's code isn't published). WordNet 3.0 via NLTK,
  first noun sense of each word, path distance. A logistic regression refitted on the essay's 100
  test sentences (Appendix A) gives a cutoff of 9 or more steps = metaphor, and 74% accuracy (45 of
  50 metaphors caught), matching the essay's path distance result. The sun/creature pair is a real
  miss, kept on purpose.
