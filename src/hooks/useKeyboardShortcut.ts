import { useEffect, useCallback } from 'react';

interface KeyboardShortcutOptions {
  /** The key to listen for (e.g., 'k', 'Escape', 'Enter') */
  key: string;
  /** Modifier keys */
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  /** Only trigger when no input/textarea is focused */
  ignoreInputs?: boolean;
  /** Whether the shortcut is active */
  enabled?: boolean;
}

/**
 * Registers a global keyboard shortcut.
 * Automatically handles Ctrl vs Cmd for cross-platform support.
 */
export function useKeyboardShortcut(
  options: KeyboardShortcutOptions,
  callback: (event: KeyboardEvent) => void,
): void {
  const {
    key,
    ctrlKey = false,
    metaKey = false,
    shiftKey = false,
    altKey = false,
    ignoreInputs = true,
    enabled = true,
  } = options;

  const handler = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Check if user is typing in an input field
      if (ignoreInputs) {
        const target = event.target as HTMLElement;
        const tagName = target.tagName.toLowerCase();
        if (tagName === 'input' || tagName === 'textarea' || target.isContentEditable) {
          return;
        }
      }

      // Check key match
      if (event.key.toLowerCase() !== key.toLowerCase()) return;

      // Check modifiers — support both Ctrl and Cmd
      const modifierKey = ctrlKey || metaKey;
      if (modifierKey && !(event.ctrlKey || event.metaKey)) return;
      if (shiftKey && !event.shiftKey) return;
      if (altKey && !event.altKey) return;

      event.preventDefault();
      callback(event);
    },
    [key, ctrlKey, metaKey, shiftKey, altKey, ignoreInputs, enabled, callback],
  );

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handler, enabled]);
}
