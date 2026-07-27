import type { AstroIntegration } from "astro";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

/**
 * Fails loudly if an unfilled `TODO:` placeholder makes it into the built output.
 * Nothing ships one today; this guards the next draft page that does.
 *
 * Warns rather than throws by default so a preview deploy still works while a page
 * is being written. Set CHECK_PLACEHOLDERS=strict (CI does this on the deploy
 * workflow) to turn it into a build failure instead.
 */
async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

export function placeholderCheck(): AstroIntegration {
  return {
    name: "tabmates:placeholder-check",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const offenders: string[] = [];

        for await (const file of walk(root)) {
          const html = await readFile(file, "utf8");
          const matches = html.match(/TODO:/g);
          if (matches) {
            offenders.push(
              `${path.relative(root, file)} (${matches.length} placeholder${
                matches.length === 1 ? "" : "s"
              })`,
            );
          }
        }

        if (offenders.length === 0) return;

        const message = [
          `${offenders.length} page(s) still contain TODO placeholders:`,
          ...offenders.map((o) => `  - ${o}`),
          "Fill these in before this goes live.",
        ].join("\n");

        if (process.env.CHECK_PLACEHOLDERS === "strict") {
          throw new Error(message);
        }
        logger.warn(message);
      },
    },
  };
}
