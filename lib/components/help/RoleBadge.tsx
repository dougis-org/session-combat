import type { HelpRole } from "@/lib/help/types";

const BADGES: Partial<Record<HelpRole, { label: string; cls: string }>> = {
  dm: { label: "DM", cls: "bg-yellow-900 text-yellow-200" },
  player: { label: "Player", cls: "bg-blue-900 text-blue-200" },
  admin: { label: "Admin", cls: "bg-red-900 text-red-200" },
};

export function RoleBadge({ roles }: { roles: HelpRole[] }) {
  const badges = roles.flatMap((r) => {
    const b = BADGES[r];
    return b ? [{ role: r, ...b }] : [];
  });
  if (badges.length === 0) return null;
  return (
    <span className="inline-flex gap-2">
      {badges.map((b) => (
        <span
          key={b.role}
          className={`rounded px-2 py-0.5 text-xs font-semibold ${b.cls}`}
        >
          {b.label}
        </span>
      ))}
    </span>
  );
}
