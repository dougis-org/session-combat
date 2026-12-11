import type { ReactNode } from "react";
import { HelpSidebar } from "@/lib/components/help/HelpSidebar";
import { getAllArticles } from "@/lib/help/registry";
import { buildSidebar } from "@/lib/help/navigation";

export default function HelpLayout({ children }: { children: ReactNode }) {
  const groups = buildSidebar(getAllArticles());
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-8">
      <aside className="lg:w-64 lg:shrink-0">
        <details className="rounded border border-gray-800 bg-gray-900 p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium text-gray-200">
            Browse help articles
          </summary>
          <div className="mt-3">
            <HelpSidebar groups={groups} />
          </div>
        </details>
        <div className="sticky top-4 hidden lg:block">
          <HelpSidebar groups={groups} />
        </div>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
