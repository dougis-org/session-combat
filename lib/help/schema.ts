import { z } from "zod";

export const HELP_ROLES = ["dm", "player", "shared", "admin"] as const;
export const HELP_KINDS = [
  "workflow",
  "reference",
  "quick-ref",
  "troubleshooting",
] as const;

export const HELP_SLUG_PATTERN = /^[a-z0-9-]+(\/[a-z0-9-]+)*$/;

export const HelpAnchorSchema = z.object({
  title: z.string(),
  tip: z.string().max(260),
});

export const HelpArticleMetaSchema = z.object({
  slug: z.string().regex(HELP_SLUG_PATTERN),
  title: z.string().min(3).max(90),
  summary: z.string().min(10).max(200),
  roles: z.array(z.enum(HELP_ROLES)).min(1),
  kind: z.enum(HELP_KINDS),
  routes: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  anchors: z.record(z.string(), HelpAnchorSchema).optional(),
  order: z.number().int().min(0),
  lastVerifiedAgainst: z.string().optional(),
});

export type HelpAnchor = z.infer<typeof HelpAnchorSchema>;
export type HelpArticleMeta = z.infer<typeof HelpArticleMetaSchema>;
