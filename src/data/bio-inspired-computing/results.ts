/**
 * Results from Ben's Biologically Inspired Computation coursework (F20BC, 2026):
 * a neural network trained by particle swarm optimisation (PSO) to spot forged
 * banknotes. Copied from the experiment results tables (CSV) and the report.
 * Results only: the coursework code stays private.
 *
 * Every figure is a mean over 50 seeded runs. Test accuracy is on the 412
 * banknotes the swarm never saw; the race curves are the best training
 * accuracy so far (the 960 notes it learns from), as the swarm or random search
 * spends its budget of 500 tries.
 */

/** Tries spent at each point of the race: 20, 40, ... 500. */
export const RACE_TRIES = Array.from({ length: 25 }, (_, i) => (i + 1) * 20);

/** Swarm of 20 guesses x 25 rounds (the baseline): best training accuracy (%) after each round. */
export const SWARM_CURVE = [
  77.1, 83.8, 86.9, 89.3, 91.4, 92.8, 93.6, 94.4, 94.9, 95.5, 95.8, 96.0, 96.2, 96.4, 96.6, 96.8, 97.0, 97.0, 97.1,
  97.2, 97.2, 97.4, 97.5, 97.6, 97.7,
];

/**
 * Random search with the same 500 tries: best training accuracy (%) after every
 * 20 tries (the results table records it every 10; every second value kept).
 */
export const RANDOM_CURVE = [
  77.1, 82.2, 84.2, 84.8, 86.3, 87.4, 87.8, 88.4, 88.8, 88.9, 89.5, 89.6, 90.0, 90.0, 90.1, 90.1, 90.4, 90.4, 90.5,
  90.6, 91.1, 91.4, 91.8, 91.8, 91.9,
];

/** Test accuracy (%) on the 412 unseen notes, same 500 tries. */
export const TEST = { swarm: '97.8', random: '93.0' };

export interface Finding {
  id: string;
  /** Tab label. */
  label: string;
  /** The finding in one plain line. */
  headline: string;
  /** One bar per setting: test accuracy (%), the best one marked. */
  bars: { name: string; value: number; best?: boolean }[];
  /** One plain line on why. */
  why: string;
}

/** "What we found": three findings from the experiments, test accuracy (%). */
export const FINDINGS: Finding[] = [
  {
    id: 'small',
    label: 'Smaller won',
    headline: 'The smallest network was the most accurate.',
    bars: [
      { name: 'No hidden layer', value: 98.8, best: true },
      { name: '1 hidden layer', value: 97.8 },
      { name: '2 hidden layers', value: 97.3 },
      { name: '3 hidden layers', value: 96.0 },
    ],
    why: 'Every extra layer adds dials to tune, so the same 500 tries go less far.',
  },
  {
    id: 'rounds',
    label: 'More rounds',
    headline: 'A few guesses for many rounds beat many guesses for a few.',
    bars: [
      { name: '10 guesses × 50 rounds', value: 98.3, best: true },
      { name: '20 × 25', value: 97.8 },
      { name: '25 × 20', value: 98.1 },
      { name: '50 × 10', value: 97.0 },
    ],
    why: 'Same 500 tries each. More rounds give the swarm more chances to learn from each other.',
  },
  {
    id: 'share',
    label: 'Sharing matters',
    headline: 'Guesses that never share do far worse.',
    bars: [
      { name: 'Own best + shared best', value: 98.0, best: true },
      { name: 'Only follow others', value: 97.2 },
      { name: 'Never share', value: 90.7 },
    ],
    why: 'On their own, each guess only remembers its own best, so good finds never spread.',
  },
];

/** The bars' scale: left edge and right edge (%). Labelled on the chart, since it doesn't start at 0. */
export const BAR_MIN = 85;
export const BAR_MAX = 100;
