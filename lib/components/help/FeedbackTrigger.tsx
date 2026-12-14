"use client";

import { useRef, useState } from "react";
import { FeedbackModal } from "@/lib/components/FeedbackModal";

export function FeedbackTrigger() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        className="rounded bg-gray-800 px-4 py-2 text-sm text-gray-100 hover:bg-gray-700"
      >
        Still stuck? Send Feedback
      </button>
      <FeedbackModal isOpen={open} onClose={close} />
    </>
  );
}
