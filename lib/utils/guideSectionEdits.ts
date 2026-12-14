import type { ChapterSection } from "@/lib/types";

export type SectionEditableFields = Partial<Pick<ChapterSection, "kind" | "title" | "text">>;

function randomToken(): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }
  const bytes = new Uint8Array(16);
  cryptoApi.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Returns a section id that does not collide with any id in `existing`. */
export function generateSectionId(existing: readonly ChapterSection[]): string {
  const taken = new Set(existing.map((s) => s.id));
  let id = `section-${randomToken()}`;
  while (taken.has(id)) id = `section-${randomToken()}`;
  return id;
}

export function addSection(
  sections: readonly ChapterSection[],
  section: ChapterSection,
): ChapterSection[] {
  return [...sections, section];
}

/** Updates kind/title/text of one section; id and imageUrl are never touched. */
export function updateSection(
  sections: readonly ChapterSection[],
  id: string,
  changes: SectionEditableFields,
): ChapterSection[] {
  return sections.map((s) => (s.id === id ? { ...s, ...changes } : s));
}

export function removeSection(
  sections: readonly ChapterSection[],
  id: string,
): ChapterSection[] {
  return sections.filter((s) => s.id !== id);
}

/**
 * Swaps a text section with its adjacent text section (skipping map sections,
 * which keep their positions). No-op at boundaries or for unknown/map ids.
 */
export function moveSection(
  sections: readonly ChapterSection[],
  id: string,
  direction: "up" | "down",
): ChapterSection[] {
  const index = sections.findIndex((s) => s.id === id);
  if (index < 0 || sections[index].imageUrl) return [...sections];
  const step = direction === "up" ? -1 : 1;
  let target = index + step;
  while (target >= 0 && target < sections.length && sections[target].imageUrl) target += step;
  if (target < 0 || target >= sections.length) return [...sections];
  const next = [...sections];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
