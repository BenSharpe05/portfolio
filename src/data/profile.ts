/**
 * Profile: Ben's CV, word for word from his PDF CV (minus the phone number),
 * plus contact details for the footer. Edit it here and every page follows.
 *
 * Privacy: no phone number, ever. The email address is stored encoded and
 * only assembled in the visitor's browser, so simple bots scraping the HTML
 * don't find it (see EmailLink.astro).
 */

export const person = {
  name: 'Ben Sharpe',
  role: 'AI Engineer',
  location: 'Edinburgh, Scotland',
  /** Email, reversed then base64-encoded. Decoded in the browser by EmailLink. */
  emailEncoded: 'bW9jLmtvb2x0dW9AZXByYWhzLm5lYg==',
  linkedin: 'https://www.linkedin.com/in/bensharpe05',
  github: 'https://github.com/BenSharpe05',
  /** This website's own code. */
  siteRepo: 'https://github.com/BenSharpe05/portfolio',
};

/** One CV entry: "**name** | *detail*" on the left, "place | **when**" on the right. */
export interface Entry {
  name: string;
  detail: string;
  place?: string;
  when?: string;
  points: string[];
  /** A project page on this site that shows this work (added under the bullets; not part of the PDF wording). */
  project?: { href: string; label: string };
}

export const summary =
  'AI engineer who turns business problems into working AI systems. Worked with the owner of an SME to design and deploy a document-AI pipeline that 15+ staff now use daily, saving around 10 hours of admin a week.';

export const education: Entry[] = [
  {
    name: 'Heriot-Watt University',
    detail: 'BSc Computer Science (Artificial Intelligence)',
    place: 'Edinburgh, Scotland',
    when: '2023 – 2027',
    points: [
      'Expected First Class. Received the Deputy Principal’s Award for academic excellence in every year of study.',
    ],
  },
  {
    name: 'Franconian International School',
    detail: 'IB Score: 37/45',
    place: 'Erlangen, Germany',
    when: '2009 – 2023',
    points: [
      'Authored a research paper detecting metaphors with natural language processing, achieving 92% accuracy.',
    ],
    project: { href: '/work/spotting-metaphors/', label: 'See the research' },
  },
];

export const experience: Entry[] = [
  {
    name: 'Collinson Ceramics',
    detail: 'Contract AI Solutions Consultant',
    place: 'Edinburgh, Scotland',
    when: '06/2025 – 10/2025 & 07/2026',
    project: { href: '/work/collinson-ceramics/', label: 'See the system I built, and try it' },
    points: [
      'Scoped AI use cases with the owner, identifying manual PDF order entry as the top priority.',
      'Owned the project end to end, designing and building the full pipeline (Outlook → Power Automate → custom Azure Document Intelligence model → Dataverse → Power Apps in Teams).',
      'Saves ~10 hours of admin a week for 15+ daily users, with low-confidence fields routed to human review.',
      'Led weekly client sessions covering requirements, progress presentations and prototype testing.',
      // The CV's fifth bullet (managing expectations / pushing back) is left out on purpose:
      // the client may read this site. See CLAUDE.md privacy rules.
    ],
  },
  {
    name: 'Exasol AG',
    detail: 'IT Intern',
    place: 'Nuremberg, Germany',
    when: '06/2021',
    points: ['Supported senior IT engineers at a data analytics provider, including server deployment.'],
  },
];

export const projects: Entry[] = [
  {
    name: 'Dissertation: LLMs as Designers of Game-Playing AI',
    detail: 'In progress, due April 2027',
    when: '2026 – 2027',
    points: [
      'Investigating whether a local LLM can design stronger game-playing AI than hand-tuned rules or a standard optimiser, using the board game Catan.',
      'Built a simulation harness (~4,000 games/hour) in which the LLM writes new code features and weights to improve the agent.',
      'Built guardrails for safe AI use, validating and auto-repairing all LLM-generated code before it runs.',
    ],
  },
  {
    name: 'Order Planner AI Agent',
    detail: 'Agentic AI prototype',
    when: '2026',
    points: [
      'Built a tool-calling LLM agent (Gemini, Python, Streamlit) solo in 3 hours that turns messy customer emails into validated delivery plans.',
      'Paired LLM planning with deterministic Python validation, so unmeetable orders return options for a human instead of guesses. Pitched to a mock senior leadership team.',
    ],
    project: { href: '/work/order-planner/', label: 'See the agent at work' },
  },
  {
    name: 'Machine Learning Coursework',
    detail: 'Heriot-Watt University, team of 5',
    when: '2026',
    points: [
      'Worked in a five-person team on crop recommendation and rice leaf disease classification, owning the neural network workstream.',
      'Built, trained and tuned convolutional neural networks that identify rice leaf diseases from photos, reaching 74.5% accuracy with the best model.',
    ],
    project: { href: '/work/rice-leaf-disease/', label: 'See the rice leaf AI' },
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'AI & Machine Learning',
    items: ['LLM Agents & Tool Calling', 'PyTorch', 'Computer Vision', 'NLP', 'Azure AI', 'Neural Networks'],
  },
  {
    label: 'Building & Platforms',
    items: ['Python', 'Java', 'Streamlit', 'Ollama', 'Microsoft Power Platform', 'Git', 'AI-Assisted Development'],
  },
  { label: 'Business', items: ['Requirements Gathering', 'Stakeholder Management', 'Presenting to Leadership'] },
];

export const interests: Entry[] = [
  { name: 'Competitive Board Gaming', detail: '#2 Ranked Catan player in Scotland', points: [] },
  { name: 'Badminton', detail: 'University 2nd Team', points: [] },
  { name: 'Poker Society', detail: 'Treasurer', points: [] },
];
