/**
 * Icon names, in their own module rather than exported from Icon.astro's
 * frontmatter: the Astro compiler hands frontmatter to esbuild in a mode that
 * rejects a multi-line union type there.
 */
export type IconName =
  | "settle"
  | "offline"
  | "currency"
  | "split"
  | "placeholder"
  | "guest"
  | "no-ads"
  | "no-analytics"
  | "server"
  | "key"
  | "github"
  | "external"
  | "download"
  | "sun"
  | "moon"
  | "arrow-right"
  | "chevron-down"
  | "shield";

/** Icons drawn as filled shapes; everything else is a stroke icon. */
export const FILLED_ICONS: ReadonlySet<IconName> = new Set(["github"]);
