import { useRef, useState, useCallback, useEffect, type KeyboardEvent, type ClipboardEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface OTPInputProps {
  /** Number of OTP digits */
  length?: number;
  /** Called when all digits are entered */
  onComplete: (otp: string) => void;
  /** Error message */
  error?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Auto-focus the first input on mount */
  autoFocus?: boolean;
}

/**
 * 6-digit OTP input with individual digit boxes.
 * Features: auto-advance, paste support, backspace navigation, auto-submit.
 */
export function OTPInput({
  length = 6,
  onComplete,
  error,
  disabled = false,
  autoFocus = true,
}: OTPInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [hasError, setHasError] = useState(false);

  // Trigger error shake
  useEffect(() => {
    if (error) {
      setHasError(true);
      // Clear after animation
      const timer = setTimeout(() => setHasError(false), 600);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Auto-focus first input
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const focusInput = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, length - 1));
    inputRefs.current[clampedIndex]?.focus();
    setActiveIndex(clampedIndex);
  }, [length]);

  const handleChange = useCallback(
    (index: number, value: string) => {
      // Accept only single digit
      const digit = value.replace(/\D/g, '').slice(-1);

      const newDigits = [...digits];
      newDigits[index] = digit;
      setDigits(newDigits);

      // Auto-advance to next input
      if (digit && index < length - 1) {
        focusInput(index + 1);
      }

      // Check if all digits are filled → auto-submit
      if (digit && newDigits.every((d) => d !== '')) {
        onComplete(newDigits.join(''));
      }
    },
    [digits, length, focusInput, onComplete],
  );

  const handleKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace') {
        e.preventDefault();
        const newDigits = [...digits];

        if (digits[index]) {
          // Clear current digit
          newDigits[index] = '';
          setDigits(newDigits);
        } else if (index > 0) {
          // Move to previous and clear it
          newDigits[index - 1] = '';
          setDigits(newDigits);
          focusInput(index - 1);
        }
      } else if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault();
        focusInput(index - 1);
      } else if (e.key === 'ArrowRight' && index < length - 1) {
        e.preventDefault();
        focusInput(index + 1);
      }
    },
    [digits, length, focusInput],
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);

      if (pastedData.length === 0) return;

      const newDigits = [...digits];
      for (let i = 0; i < pastedData.length; i++) {
        newDigits[i] = pastedData[i];
      }
      setDigits(newDigits);

      // Focus the next empty input or the last one
      const nextEmptyIndex = newDigits.findIndex((d) => d === '');
      focusInput(nextEmptyIndex === -1 ? length - 1 : nextEmptyIndex);

      // Auto-submit if all digits are filled
      if (newDigits.every((d) => d !== '')) {
        onComplete(newDigits.join(''));
      }
    },
    [digits, length, focusInput, onComplete],
  );

  /** Reset all digits (called externally on error) */
  const reset = useCallback(() => {
    setDigits(Array(length).fill(''));
    focusInput(0);
  }, [length, focusInput]);

  // Expose reset via effect when error changes
  useEffect(() => {
    if (error) {
      // Clear digits on error so user can retry
      const timer = setTimeout(() => reset(), 800);
      return () => clearTimeout(timer);
    }
  }, [error, reset]);

  return (
    <div className="space-y-3">
      <motion.div
        className="flex justify-center gap-3"
        animate={hasError ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            value={digit}
            disabled={disabled}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => setActiveIndex(index)}
            className={cn(
              'h-14 w-12 rounded-lg border text-center text-xl font-semibold transition-all',
              'focus:outline-none focus:ring-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              // States
              digit
                ? 'border-primary bg-surface text-foreground'
                : 'border-input bg-surface text-foreground',
              activeIndex === index && !error
                ? 'border-ring ring-ring/20 ring-2'
                : '',
              error
                ? 'border-error bg-error-muted text-error'
                : '',
            )}
            aria-label={`Digit ${index + 1}`}
          />
        ))}
      </motion.div>

      {/* Error message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-error text-center text-sm"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
