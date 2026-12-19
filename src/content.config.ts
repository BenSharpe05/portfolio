/**
 * Content collections: the site's content lives in files, separate from layout.
 *
 * Adding a project = adding one Markdown file to src/content/projects/.
 * The schema below checks every file at build time, so a typo or missing
 * field fails the build instead of shipping a broken page.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    /** Short name shown in the index, e.g. "Order Planner agent". */
    title: z.string(),
    /** One-line outcome in plain English, shown under the title. Not needed for `in-progress`. */
    outcome: z.string().default(''),
    year: z.number().int().min(2015).max(2100),
    type: z.enum(['Client', 'Interview task', 'University', 'School', 'Personal']),
    /**
     * Position on the home page and in the "Next project" chain; lower comes first.
     * Each project has its own number (spaced by 10, so one can slot between two
     * without renumbering the rest). The first live project is featured on the home page.
     */
    order: z.number().int(),
    /**
     * live: has a page. coming-soon: listed but greyed out, no page.
     * in-progress: named under "Currently working on" on the home page, no page.
     * draft: not shown anywhere (a project being built).
     */
    status: z.enum(['live', 'coming-soon', 'in-progress', 'draft']).default('draft'),
    /** Home page: the headline number shown on the project's row, e.g. { value: "~10 hrs", label: "of admin saved a week" }. */
    stat: z.object({ value: z.string(), label: z.string() }).optional(),
    /**
     * Project page: big headline numbers under the title, e.g.
     * { value: "~10 hrs", label: "of admin saved every week" }. Two reads best.
     */
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    /** Project page: who the work was for, shown above the stats, e.g. a client company. */
    client: z.object({ name: z.string(), about: z.string() }).optional(),
    /** Project page: heading over the concept picture. Defaults to "How it works". */
    leadTitle: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Project page: the one line under the title saying what it is. Defaults to the outcome line. */
    intro: z.string().optional(),
    /** Project page: buttons under the "Built for" line, e.g. the source code on GitHub. */
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    /**
     * Project page: "How it's built", a closed panel for engineers (opens on click),
     * placed before "Behind the project". Short labelled facts: model, data, checks, cost.
     * `chart: 'bleu-by-size'` adds the translation score chart at the top.
     */
    build: z
      .object({
        chart: z.enum(['bleu-by-size']).optional(),
        items: z.array(z.object({ label: z.string(), text: z.string() })).min(1).max(8),
      })
      .optional(),
    /**
     * Project page: the "Behind the project" section at the bottom, in Ben's own voice.
     * `title` is the role (a job title where there was one, as on the CV); `summary` is
     * one line of context; `points` are up to five labelled first-person passages
     * (how I worked, why it went well, what I learnt), one or two sentences each;
     * `skills` are the people/working skills shown as chips beside the `tags` (tech).
     */
    role: z
      .object({
        title: z.string(),
        summary: z.string(),
        points: z.array(z.object({ title: z.string(), text: z.string() })).min(1).max(5),
        skills: z.array(z.string()).default([]),
      })
      .optional(),
    /**
     * Project page: the interactive demo, picked by folder name: `kind: my-demo` uses
     * src/components/demos/my-demo/index.ts (see src/lib/registry.ts). The build stops
     * if the folder is missing.
     */
    demo: z
      .object({
        kind: z.string(),
        title: z.string(),
        /** One or two plain sentences above the demo saying what to do and what it is. */
        caption: z.string(),
      })
      .optional(),
    /** Project page: a small note at the very end, e.g. that the data is invented. */
    note: z.string().optional(),
    /**
     * Optional animated preview shown beside the index on hover.
     * `kind` is a file name in src/components/previews/ (without .astro).
     */
    preview: z
      .object({
        kind: z.string(),
        /** One plain sentence under the preview saying what it shows. */
        caption: z.string(),
      })
      .optional(),
  }).refine((p) => p.status === 'in-progress' || p.status === 'draft' || p.outcome.length > 0, {
    message: 'A listed project needs an `outcome` line (only in-progress and draft projects may leave it out).',
    path: ['outcome'],
  }),
});

export const collections = { projects };
