/** Pure types shared by server and client help modules (no runtime imports). */
export type HelpRole = "dm" | "player" | "shared" | "admin";
export type HelpSearchRole = "all" | "dm" | "player";

export interface HelpSearchEntry {
  slug: string;
  title: string;
  summary: string;
  headings: string[];
  keywords: string[];
  roles: HelpRole[];
  routes: string[];
}
