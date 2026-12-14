import Link from "next/link";
import type { HelpNavItem } from "@/lib/help/navigation";

export function WorkflowStepper({
  prev,
  next,
}: {
  prev?: HelpNavItem;
  next?: HelpNavItem;
}) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="Workflow steps"
      className="mt-10 flex justify-between gap-4 border-t border-gray-800 pt-6"
    >
      {prev ? (
        <Link
          href={`/help/${prev.slug}`}
          className="rounded border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:bg-gray-800"
        >
          Previous: {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/help/${next.slug}`}
          className="rounded border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:bg-gray-800"
        >
          Next: {next.title}
        </Link>
      ) : null}
    </nav>
  );
}
