'use client';

interface FieldCounterProps {
  id: string;
  count: number;
  max: number;
}

export function FieldCounter({ id, count, max }: FieldCounterProps) {
  const overLimit = count > max;
  return (
    <span
      id={id}
      className={`text-xs tabular-nums ${overLimit ? 'text-red-400 font-medium' : 'text-gray-400'}`}
    >
      {count} / {max}
    </span>
  );
}
