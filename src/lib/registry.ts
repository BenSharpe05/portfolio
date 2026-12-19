/**
 * Finds each project's own demo and preview by folder or file name, so adding a
 * project never means editing a shared list (several projects can be built at once
 * without clashing).
 *
 * - Demo: `demo.kind: <name>` in a project's front matter uses
 *   `src/components/demos/<name>/index.ts`, which exports `Overview` (the picture on
 *   the shaded band) and `Demo` (the interactive part under "See it work").
 * - Preview: `preview.kind: <name>` uses `src/components/previews/<name>.astro`
 *   (the small animation beside the home page list).
 *
 * A name with no matching file stops the build with a clear message.
 */
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

interface DemoParts {
  Overview: AstroComponentFactory;
  Demo: AstroComponentFactory;
}

const demoFiles = import.meta.glob<DemoParts>('../components/demos/*/index.ts', { eager: true });
const previewFiles = import.meta.glob<{ default: AstroComponentFactory }>('../components/previews/*.astro', {
  eager: true,
});

/** The name between the last slash and the extension, or the folder before `/index.ts`. */
const nameOf = (path: string) => path.replace(/\/index\.ts$/, '').replace(/^.*\//, '').replace(/\.astro$/, '');

export const DEMOS: Record<string, DemoParts> = Object.fromEntries(
  Object.entries(demoFiles).map(([path, mod]) => [nameOf(path), mod]),
);
export const PREVIEWS: Record<string, AstroComponentFactory> = Object.fromEntries(
  Object.entries(previewFiles).map(([path, mod]) => [nameOf(path), mod.default]),
);

export function demoFor(kind: string, project: string): DemoParts {
  const parts = DEMOS[kind];
  if (!parts) {
    throw new Error(
      `Project "${project}" asks for demo "${kind}", but there is no src/components/demos/${kind}/index.ts. ` +
        `Known demos: ${Object.keys(DEMOS).join(', ')}.`,
    );
  }
  return parts;
}

export function previewFor(kind: string, project: string): AstroComponentFactory {
  const Preview = PREVIEWS[kind];
  if (!Preview) {
    throw new Error(
      `Project "${project}" asks for preview "${kind}", but there is no src/components/previews/${kind}.astro. ` +
        `Known previews: ${Object.keys(PREVIEWS).join(', ')}.`,
    );
  }
  return Preview;
}
