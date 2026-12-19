# Rice leaf disease spotter (`/work/rice-leaf-disease/`)

Data Mining & Machine Learning group coursework (F21DL, group of 5, November 2026).

## Facts Ben confirmed (2026-12-19)

- The photo AI (the CNN part: setup, training, comparison of five designs, that part of the
  report) was Ben's. The rest of the group did crop recommendation from soil and weather data. The page is about Ben's part; the crop half gets one line in
  "How it's built".
- Year 2026. The mark is not shown (Ben thinks marks are irrelevant).
- The coursework code stays private: never commit or link it. Results only.
- The team members aren't named.

## Page

- Headline number: 74.5% vs 20% (Ben chose it 2026-12-19 to match his CV: test accuracy of the fine-tuned ResNet18 at lr 1e-4, mean of 3 seeds; was 73.1% at lr 3e-4, vs
  guessing one of five). Accuracy is used rather than macro-F1 because it reads in plain words;
  macro-F1 is in "How it's built".
- Overview (`demos/rice-leaf/LeafOverview.astro`): drawn leaf → image AI → disease name, then the
  lesson: 78% right on plain backgrounds, 67% in the field.
- Demo (`demos/rice-leaf/ModelTest.astro`): five designs as bars with the 20% guessing line, and
  a switch for all / plain background / field photos.
- Leaves are drawings. The real photos (Dhan-Shomadhan, CC BY 4.0, Mendeley Data) could not be
  downloaded from this environment (the site's bot check blocks it) and Ben doesn't have a copy.

## Data

`src/data/rice-leaf-disease/results.ts`, copied from the coursework's
`results/cnn/report/r4_results_table.csv` (166 test photos: 116 white background, 50 field).
