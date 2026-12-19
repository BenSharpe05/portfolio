---
title: Training an AI with a swarm
outcome: Trained an AI to spot forged banknotes with a swarm of guesses
leadTitle: "The idea: guesses that share what they find"
intro: "We trained a small AI to spot forged banknotes without the usual training maths, using a swarm of guesses that share what they find."
year: 2026
type: University
order: 50
status: live
stat:
  value: 98.8%
  label: of new banknotes judged right
preview:
  kind: swarm
  caption: "A swarm of guesses closing in on the best settings for my AI."
stats:
  - { value: "98.8%", label: "of new banknotes judged right, best setup" }
  - { value: "97.8% vs 93.0%", label: "swarm vs random guessing, same 500 tries" }
  - { value: "30", label: "setups tested, each run 50 times" }
tags: [Python, NumPy, Neural networks, Particle swarm optimisation, Statistics]
client:
  name: Heriot-Watt University
  about: coursework for my biologically inspired computation course
role:
  title: University coursework
  summary: "Done as a pair for my biologically inspired computation course."
  points:
    - { title: "The question", text: "Can a swarm of guesses, inspired by flocking birds, train an AI with no gradient maths at all? And which settings matter most?" }
    - { title: "What I built", text: "The neural network, the link that turns each guess into a working network, and every experiment. My partner built the swarm. Agreeing that link first let us build both halves at once." }
    - { title: "A fair test", text: "Every setup ran 50 times on the same seeds and the same split of notes, and statistical tests decided which differences were real." }
    - { title: "What I learnt", text: "Simpler won. With only 500 tries, the smallest network was the most accurate, because every extra dial made the search harder." }
  skills: [Experiment design, Statistics, Teamwork]
build:
  items:
    - { label: "Data", text: "UCI Banknote Authentication: 1,372 notes, 4 features from wavelet-transformed scans. Stratified 70/30 split (960 train, 412 test), standardised on the training set only." }
    - { label: "Network", text: "A configurable feedforward ANN in NumPy, from scratch: any number of layers and neurons, logistic, ReLU, tanh or identity per layer. Baseline 4-5-1 (tanh, logistic output), 31 parameters." }
    - { label: "Swarm", text: "Particle swarm optimisation with informants (Luke, Algorithm 39), from scratch. Each particle is the whole network flattened into one vector; fitness is training accuracy." }
    - { label: "Extensions", text: "The swarm can also pick each hidden layer’s activation (argmax over three extra values per layer), and four boundary strategies (none, clamp, reflect, reinit). A random-search baseline with the same interface." }
    - { label: "Method", text: "One factor changed at a time from a literature baseline (20 particles x 25 iterations, Clerc-Kennedy coefficients). 50 seeded runs per setup; Kruskal-Wallis and Mann-Whitney U with Holm correction." }
    - { label: "Result", text: "Baseline 97.8% test accuracy vs 93.0% for random search (p < 0.001). Best: 98.8% with no hidden layer, 98.7% with inertia 0.4; test within one point of train everywhere, so no overfitting." }
demo:
  kind: bio-inspired-computing
  title: See it work
  caption: "Press Start to race the swarm against random guessing. Both get 500 tries at my AI’s settings."
note: "Every number is from our experiment results; the lines in the race are real averages of 50 runs. The dots illustrate each search: the real one tunes 31 settings at once, which can’t be drawn."
---
