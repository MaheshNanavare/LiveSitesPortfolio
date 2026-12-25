"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Copies the address for people without a mail app set up. Renders nothing
// until the browser is known to have a clipboard, so there's never a dead
// button.
export default function CopyEmail({ email }: { email: string }) {
  const canCopy = useSyncExternalStore(
    subscribe,
    () => Boolean(navigator.clipboard),
    () => false,
  );
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!canCopy) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Permission refused: the label stays put and the mailto link still works.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="min-w-28 rounded-full border border-iron-rule px-4 py-1.5 text-sm font-semibold text-on-iron hover:border-on-iron-muted transition-colors"
      >
        {copied ? "Copied" : "Copy email"}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
