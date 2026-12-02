"use client";

import { useState, useCallback } from "react";
import NeedHelpPanel from "./NeedHelpPanel";

/**
 * NeedHelp — floating trigger + guided panel.
 *
 * Trigger: fixed bottom-right pill button.
 * Panel: opens above the trigger, bottom-right anchored.
 * Never auto-opens. Closed by default.
 */
export default function NeedHelp() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen(v => !v), []);

  return (
    <div className="nh-root" aria-live="polite">
      {open && <NeedHelpPanel onClose={close} />}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={open ? "Close assistance panel" : "Need help? Open assistance panel"}
        className={`nh-trigger ${open ? "nh-trigger--open" : ""}`}
      >
        {open ? (
          <>
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <span>Close</span>
          </>
        ) : (
          <>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><circle cx="12" cy="12" r="10"/><path d="M12 17h.01"/>
            </svg>
            <span>Need Help?</span>
          </>
        )}
      </button>
    </div>
  );
}
