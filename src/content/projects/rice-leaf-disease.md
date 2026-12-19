---
# Data Mining & Machine Learning group coursework (F21DL, group of 5). Ben's part was the
# photo AI; the rest of the group did crop recommendation. Notes: docs/projects/rice-leaf-disease.md
title: Rice leaf disease spotter
outcome: Taught an AI to name a rice leaf’s disease from a photo
intro: "I taught an AI to tell which of five diseases a rice leaf has, from a photo."
leadTitle: "Photo in, disease out"
year: 2026
type: University
order: 40
status: live
stat:
  value: 74.5% vs 20%
  label: right diagnosis, my AI vs guessing
preview:
  kind: leaf-bars
  caption: "Five AI designs tested on the same leaf photos. Retrained ready-made AI won."
stats:
  - { value: "74.5% vs 20%", label: "right diagnosis, my AI vs guessing" }
  - { value: "5", label: "AI designs tested fairly" }
  - { value: "1,106", label: "leaf photos to learn from" }
tags: [Python, PyTorch, Computer vision, CNN, Transfer learning, scikit-learn]
client:
  name: Heriot-Watt University
  about: group coursework for my data mining and machine learning course
role:
  title: University coursework
  summary: "Group coursework for five of us. The photo AI was my part."
  points:
    - { title: "The question", text: "Can an AI tell five rice leaf diseases apart from a photo? And does it still work on photos a farmer would take in a field?" }
    - { title: "My part", text: "The photo AI: I set up the test, trained and compared five designs, and wrote that part of the report. The rest of the group picked the best crop for a field from soil and weather data." }
    - { title: "A fair test", text: "Every design saw the same photos. Choices were made on a separate check set, so the 166 test photos were only used once, for the final score." }
    - { title: "What I learnt", text: "Retraining a ready-made image AI beat building one from scratch, because 774 training photos are too few to learn from nothing. And a good score on tidy photos hides how much harder real field photos are." }
  skills: [Experiment design, Critical thinking, Teamwork]
build:
  items:
    - { label: "Data", text: "Dhan-Shomadhan: 1,106 photos of rice leaves from Bangladesh with five diseases, on a white or a field background. One fixed split, 774 train, 166 validation, 166 test, stratified by disease and background." }
    - { label: "Designs", text: "A random forest and an MLP on raw pixels, an ImageNet ResNet18 frozen, a small CNN from scratch (1.2M parameters), and ResNet18 fully fine-tuned (11.2M)." }
    - { label: "Training", text: "PyTorch. 128 or 224 pixel inputs with random crops, flips, rotations and colour jitter; class-weighted loss; AdamW, learning rate halved on plateau, early stopping on validation macro-F1." }
    - { label: "Result", text: "Fine-tuned ResNet18 at learning rate 1e-4: test accuracy 74.5% ± 1.5 and macro-F1 0.72 ± 0.02 over 3 seeds (small CNN 0.61, the rest 0.42 to 0.46, chance 0.20). Accuracy 78% on white backgrounds, 67% in the field. The rate picked on validation, 3e-4, scored 73.1%. Brown Spot and Leaf Scald were most often mistaken for Rice Blast." }
    - { label: "The other half", text: "The group’s crop recommender (k-NN, random forest, Naive Bayes on soil and weather data) picked the right crop out of 22 over 97% of the time." }
demo:
  kind: rice-leaf
  title: See it work
  caption: "Press play to score five AI designs on 166 leaf photos they never trained on, then try the field photos."
note: "The scores are my real test results. The leaves are drawings; the photos the AI learnt from are the public Dhan-Shomadhan dataset."
---
