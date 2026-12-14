'use client';

import { FormEvent, useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { validatePasswordForClient } from '@/lib/validation/password';
import { validateUsername } from '@/lib/validation/username';
import { PasswordRequirements } from '@/lib/components/PasswordRequirements';

export default function RegisterPage() {
  const { register, loading, error, isAuthenticated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/campaigns');
    }
  }, [isAuthenticated, router]);

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: 'No password', color: 'text-gray-400' };
    
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^a-zA-Z0-9]/.test(pwd)) score++;

    if (score < 2) return { score: 1, label: 'Weak', color: 'text-red-400' };
    if (score < 4) return { score: 2, label: 'Fair', color: 'text-yellow-400' };
    if (score < 6) return { score: 3, label: 'Good', color: 'text-green-400' };
    return { score: 4, label: 'Strong', color: 'text-green-500' };
  };

  const strength = getPasswordStrength(password);

  // Memoize password validation to avoid recalculating on every render
  const passwordValidation = useMemo(
    () => validatePasswordForClient(password),
    [password]
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    // Client-side validation
    if (!email.trim()) {
      setFormError('Email is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address');
      return;
    }

    const usernameValidation = validateUsername(username);
    if (!usernameValidation.valid) {
      setFormError(usernameValidation.errors[0]?.message || 'Username does not meet requirements');
      return;
    }

    if (!password) {
      setFormError('Password is required');
      return;
    }

    if (!passwordValidation.valid) {
      setFormError(passwordValidation.errors[0] || 'Password does not meet requirements');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    const success = await register(email, password, username);
    if (success) {
      router.replace('/campaigns');
      return;
    } else {
      setFormError(error || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username Input */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username (4-20 chars)"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
              aria-describedby="username-rules"
              disabled={loading}
            />
            <p id="username-rules" className="text-xs text-gray-400 mt-1">
              4–20 characters: letters, numbers, underscores, and hyphens only.
            </p>
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
              disabled={loading}
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
              disabled={loading}
            />
          </div>

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-2">
              <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1 rounded ${
                      i < strength.score ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
              <p
                data-testid="password-strength"
                data-strength={strength.label.toLowerCase()}
                className={`text-xs font-medium ${strength.color}`}
              >
                Password Strength: {strength.label}
              </p>
            </div>
          )}

          {/* Password Requirements */}
          <PasswordRequirements password={password} />

          {/* Confirm Password Input */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
              disabled={loading}
            />
            {password && confirmPassword && password !== confirmPassword && (
              <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
            )}
          </div>

          {/* Error Message */}
          {(formError || error) && (
            <div className="p-4 bg-red-900 border border-red-700 rounded text-red-200 text-sm">
              {formError || error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !passwordValidation.valid}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded transition-colors"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
