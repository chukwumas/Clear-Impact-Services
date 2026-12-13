/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

/**
 * Adds WCAG 2.1 AA modal keyboard accessibility:
 * - Closes on Escape
 * - Traps Tab / Shift+Tab focus inside the modal container
 * - Restores focus to the previously focused element on close
 *
 * Accepts an optional external ref, or returns an internal ref you can attach
 * directly to the modal dialog container.
 */
export function useAccessibleModal(
  isOpen: boolean,
  onClose: () => void,
  externalRef?: RefObject<HTMLElement | null>
): RefObject<HTMLDivElement | null> {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const activeRef = externalRef ?? internalRef;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const container = activeRef.current;

    const getVisibleFocusables = (root: HTMLElement): HTMLElement[] =>
      (Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)) as HTMLElement[]).filter(
        (el) => el.offsetParent !== null
      );

    const focusFirst = () => {
      if (!container) return;
      const focusables = getVisibleFocusables(container);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        container.focus();
      }
    };

    const rafId = window.requestAnimationFrame(focusFirst);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !container) return;

      const focusables = getVisibleFocusables(container);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !container.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !container.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose, activeRef]);

  return internalRef;
}
