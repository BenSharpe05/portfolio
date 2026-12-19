---
# IB Extended Essay (Computer Science). Notes: docs/projects/spotting-metaphors.md
title: Spotting metaphors with AI
outcome: Taught a computer to tell a metaphor from a plain statement
intro: "Can a computer tell “my lawyer is a shark” from “my lawyer is a devious man”? I tested six ways to find out."
leadTitle: "The idea: a metaphor links two distant things"
year: 2023
type: School
order: 70
status: live
stat:
  value: 92%
  label: of metaphors caught
stats:
  - { value: "92%", label: "of metaphors caught by the best method" }
  - { value: "6", label: "ways of measuring meaning compared" }
  - { value: "100", label: "test sentences, written in pairs" }
tags: [Python, NLP, WordNet, Stanford Parser, Logistic regression]
client:
  name: International Baccalaureate
  about: my Extended Essay, a 4,000-word research paper in Computer Science
role:
  title: IB Extended Essay
  summary: "A research paper written alone in my last year of school, alongside the IB diploma."
  points:
    - { title: "The question", text: "Metaphors turn up in about one sentence in three, and they're the hardest language device for a computer to read. If one could be spotted, simpler ones like similes should follow." }
    - { title: "What I did", text: "Adapting an open-source metaphor detector, I set up the experiment around it: six ways of scoring how close two words are in meaning, each turned into a yes-or-no call with logistic regression." }
    - { title: "A fair test", text: "No ready-made test set fitted, so I wrote 100 sentences in pairs. Each metaphor has a literal twin with the same shape, so only the meaning changes." }
    - { title: "What I learnt", text: "The simplest measure scored best, and the method leans towards calling things metaphors. Writing my own test data also taught me how much a result depends on it." }
  skills: [Research, Experiment design, Technical writing]
build:
  items:
    - { label: "Pipeline", text: "The Stanford Parser finds the two nouns being compared (an “X is Y” sentence: its subject and complement). Each noun is matched to its meaning in WordNet, then six similarity measures score the pair." }
    - { label: "Measures", text: "Edge-based: path distance, Leacock-Chodorow, Wu-Palmer. Node-based, using information content from the MASC corpus: Resnik, Jiang-Conrath, Lin." }
    - { label: "Deciding", text: "One logistic regression per measure turns a similarity score into the chance of a metaphor; above 50% counts as one. Every model was statistically significant (p < 0.05)." }
    - { label: "Results", text: "Path distance did best: 74% accuracy, F1 77. Jiang-Conrath caught 92% of metaphors but also flagged the most literal sentences. All six scored F1 69 to 77; published methods quoted in the essay scored 65 to 79 on other datasets." }
    - { label: "Test data", text: "100 “X is Y” sentences: 50 metaphors, each with a literal twin. Python 2.7, Stanford Parser 4.2.0, WordNet 3.1." }
demo:
  kind: metaphors
  title: See it work
  caption: "Pick a pair of sentences and press Check. It finds the two things being compared and counts the steps between them in a family tree of English words."
note: "The demo's word chains were recomputed for this page with WordNet and the path distance method, taking each word's most common meaning; its 9-step cutoff comes from refitting on my 100 test sentences, which gives the same 74% accuracy as in the essay."
---
