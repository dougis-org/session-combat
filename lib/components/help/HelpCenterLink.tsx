import React from 'react';
import Link from 'next/link';

export function HelpCenterLink({
  label,
  href,
  enabled,
  onNavigate,
}: {
  label: string;
  href: string;
  enabled: boolean;
  onNavigate: () => void;
}) {
  if (enabled) {
    return (
      <Link href={href} onClick={onNavigate} className="text-blue-400 hover:underline">
        {label}
      </Link>
    );
  }
  return (
    <button
      type="button"
      aria-disabled="true"
      onClick={(e) => e.preventDefault()}
      className="cursor-not-allowed text-gray-500"
    >
      {label}
    </button>
  );
}
