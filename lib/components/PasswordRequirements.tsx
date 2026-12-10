interface Props {
  password: string;
}

const REQUIREMENTS: { testId: string; label: string; test: (pwd: string) => boolean }[] = [
  { testId: 'req-length', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { testId: 'req-lowercase', label: 'Lowercase letter (a-z)', test: (p) => /[a-z]/.test(p) },
  { testId: 'req-uppercase', label: 'Uppercase letter (A-Z)', test: (p) => /[A-Z]/.test(p) },
  { testId: 'req-number', label: 'Number (0-9)', test: (p) => /[0-9]/.test(p) },
];

/** Live password-rules checklist shared by the register and reset-password forms. */
export function PasswordRequirements({ password }: Props) {
  return (
    <div className="bg-gray-700 rounded p-3 text-xs text-gray-300 space-y-1">
      <p className="font-semibold text-gray-200 mb-2">Password requirements:</p>
      <ul className="list-disc list-inside space-y-1">
        {REQUIREMENTS.map(({ testId, label, test }) => {
          const satisfied = test(password);
          return (
            <li
              key={testId}
              data-testid={testId}
              data-satisfied={satisfied}
              className={satisfied ? 'text-green-400' : 'text-gray-400'}
            >
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
