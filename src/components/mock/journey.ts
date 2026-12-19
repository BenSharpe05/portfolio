/**
 * MOCKUP ONLY (design overhaul planning, 2026-12-19). Not for production.
 * The words each home mockup uses for its chapters. Scope comes first: what kind of
 * work it was, so a real system in daily use reads as bigger than coursework.
 */
export interface Chapter {
  slug: string;
  /** Short wayfinding name, e.g. in a tour bar or side nav. */
  nav: string;
  /** The scope line: what kind of work this was. */
  scope: string;
  /** True for the live client system: gets the strongest scope mark. */
  live?: boolean;
  title: string;
  line: string;
}

export const chapters: Chapter[] = [
  {
    slug: 'collinson-ceramics',
    nav: 'A live system',
    scope: 'Live · in daily use at Collinson Ceramics since 2025',
    live: true,
    title: 'An AI that reads a tile company’s orders',
    line: 'Suppliers email orders in. My system reads them and puts them straight into the app staff plan deliveries with.',
  },
  {
    slug: 'order-planner',
    nav: 'An interview task',
    scope: 'Interview task · 3-hour case exercise',
    title: 'An agent that turns messy emails into delivery plans',
    line: 'Built solo in three hours for an AI engineering interview. It reads a customer email, checks stock and plans the delivery.',
  },
  {
    slug: 'translation',
    nav: 'University research',
    scope: 'University coursework · Heriot-Watt',
    title: 'Older AI beat newer AI at translation',
    line: 'I trained eight models to translate English to German, comparing an older AI design with a newer one. The older one won.',
  },
];

/** The remaining projects, shown small at the end. */
export const restOrder = ['rice-leaf-disease', 'bio-inspired-computing', 'attendance-app', 'spotting-metaphors', 'maths-ia'];
