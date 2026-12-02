"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  categories,
  followUpOptions,
  buildWhatsAppEnquiry,
  emptyJourney,
  getCategoryLabel,
  type CategoryId,
  type EnquiryJourney,
} from "@/lib/needHelp";

type Step = "categories" | "follow-up" | "description" | "review";

const STEP_LABELS: Record<Step, string> = {
  categories:  "YOUR NEED",
  "follow-up": "YOUR REQUIREMENTS",
  description: "YOUR SITUATION",
  review:      "REVIEW",
};

const STEP_NUMBERS: Record<Step, number> = {
  categories:  1,
  "follow-up": 2,
  description: 2,
  review:      3,
};

const TOTAL_STEPS = 3;

/* ── Category icon config — static, defined once outside component ──────── */
type CatIconConfig = {
  bg: string;    // icon square background colour
  stroke: string; // icon stroke/fill colour (passed as CSS currentColor)
  paths: ReactNode; // SVG children — branded handzj icons
};

const CAT_ICONS: Record<string, CatIconConfig> = {
  website: {
    bg: "#101820", stroke: "#16836A", // Deep Ink + Signal Green
    paths: ( // hj-build — building blocks
      <>
        <rect x="8" y="3" width="8" height="7" rx="1" />
        <rect x="3" y="14" width="8" height="7" rx="1" />
        <rect x="13" y="14" width="8" height="7" rx="1" />
      </>
    ),
  },
  software: {
    bg: "#263238", stroke: "#D99A2B", // Graphite + Amber
    paths: ( // hj-power — lightning bolt
      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    ),
  },
  automation: {
    bg: "#0D5C4A", stroke: "#F7F5EF", // Deep Green + Ivory
    paths: ( // hj-growth — rising arrow chart
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
  },
  integration: {
    bg: "#101820", stroke: "#FF8C00", // Deep Ink + Sunset Orange
    paths: ( // hj-diagnostic — clipboard with pulse line
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M8 14h2.5l1.5-3 2 6 1.5-3H16" />
      </>
    ),
  },
  process: {
    bg: "#263238", stroke: "#16836A", // Graphite + Signal Green
    paths: ( // hj-resume — circular arrow with play
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
        <path d="M10 8.5v7l5.5-3.5z" />
      </>
    ),
  },
  "something-else": {
    bg: "#D99A2B", stroke: "#101820", // Amber + Deep Ink
    paths: ( // hj-help — life buoy
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M4.93 4.93l4.24 4.24" />
        <path d="M14.83 9.17l4.24-4.24" />
        <path d="M14.83 14.83l4.24 4.24" />
        <path d="M9.17 14.83l-4.24 4.24" />
      </>
    ),
  },
};

type NeedHelpPanelProps = {
  onClose: () => void;
};

export default function NeedHelpPanel({ onClose }: NeedHelpPanelProps) {
  const [step, setStep] = useState<Step>("categories");
  const [journey, setJourney] = useState<EnquiryJourney>(emptyJourney());
  const panelRef  = useRef<HTMLDivElement>(null);
  const closeRef  = useRef<HTMLButtonElement>(null);

  /* Focus close button on open */
  useEffect(() => { closeRef.current?.focus(); }, []);

  /* Escape closes */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  /* Click outside closes */
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) onClose();
    };
    const t = setTimeout(() => document.addEventListener("mousedown", fn), 150);
    return () => { clearTimeout(t); document.removeEventListener("mousedown", fn); };
  }, [onClose]);

  const selectCategory = useCallback((id: CategoryId) => {
    const next = { ...emptyJourney(), category: id, timestamp: new Date().toISOString() };
    setJourney(next);
    // Persist to sessionStorage so TabFX can detect an enquiry in progress
    try { sessionStorage.setItem("hj.needhelp.v1", JSON.stringify(next)); } catch { /* ignore */ }
    setStep(id === "something-else" ? "description" : "follow-up");
  }, []);

  const toggleFollowUp = useCallback((id: string) => {
    setJourney(prev => {
      const next = {
        ...prev,
        followUps: prev.followUps.includes(id)
          ? prev.followUps.filter(f => f !== id)
          : [...prev.followUps, id],
      };
      try { sessionStorage.setItem("hj.needhelp.v1", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const restart = useCallback(() => {
    setJourney(emptyJourney());
    setStep("categories");
    try { sessionStorage.removeItem("hj.needhelp.v1"); } catch { /* ignore */ }
  }, []);
  const isSomethingElse = journey.category === "something-else";
  const currentFollowUps = journey.category ? followUpOptions[journey.category] : [];
  const whatsappUrl = buildWhatsAppEnquiry(journey);
  const stepNum = STEP_NUMBERS[step];

  /* ------------------------------------------------------------------ */
  return (
    <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="nh-title" className="nh-panel">

      {/* ── HEADER ── */}
      <div className="nh-panel-header">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            {/* Eyebrow — STEP N OF 3 · LABEL */}
            <p className="nh-eyebrow">
              STEP {stepNum} OF {TOTAL_STEPS}
              <span className="nh-eyebrow-sep">·</span>
              {STEP_LABELS[step]}
            </p>
            {/* Progress bar — done=amber, current=green, pending=grey */}
            <div className="nh-progress-bar" role="progressbar" aria-valuenow={stepNum} aria-valuemin={1} aria-valuemax={TOTAL_STEPS} aria-label={`Step ${stepNum} of ${TOTAL_STEPS}`}>
              {[1, 2, 3].map(n => (
                <div key={n} className={`nh-progress-seg ${n < stepNum ? "nh-progress-seg--done" : n === stepNum ? "nh-progress-seg--on" : ""}`} />
              ))}
            </div>
            <h2 id="nh-title" className="nh-panel-title">
              {step === "categories" && "What can we help you with?"}
              {step === "follow-up"  && journey.category && getCategoryLabel(journey.category)}
              {step === "description" && "Tell us about your challenge"}
              {step === "review"     && "Your enquiry"}
            </h2>
            {step === "categories" && (
              <p className="nh-panel-intro">Every business has a challenge. Let&apos;s find the right way forward.</p>
            )}
          </div>
          {/* Close */}
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="nh-close-btn">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ── BODY ── scrollable */}
      <div className="nh-panel-body">

        {/* STEP 1: Category list */}
        {step === "categories" && (
          <ul className="nh-list" role="list">
            {categories.map((cat) => {
              const cfg = CAT_ICONS[cat.id] ?? CAT_ICONS["something-else"];
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    className="nh-cat-btn group"
                  >
                    {/* Icon square — bg and stroke from DNA colour config */}
                    <span
                      className="nh-cat-icon"
                      style={{ background: cfg.bg, color: cfg.stroke }}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {cfg.paths}
                      </svg>
                    </span>
                    <span className="nh-cat-text">
                      <span className="nh-cat-label">{cat.label}</span>
                      <span className="nh-cat-desc">{cat.description}</span>
                    </span>
                    <svg
                      className="nh-chevron"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </li>
              );
            })}

            {/* Not sure section */}
            <li>
              <div className="nh-notsure">
                <p className="nh-notsure-title">Not sure where to start?</p>
                <p className="nh-notsure-body">That&apos;s fine. Tell us a little about your challenge and we&apos;ll help you work out the next step.</p>
                <button type="button" onClick={() => selectCategory("something-else")} className="nh-link-btn">
                  Describe your situation →
                </button>
              </div>
            </li>
          </ul>
        )}

        {/* STEP 2: Follow-up multi-select */}
        {step === "follow-up" && journey.category && !isSomethingElse && (
          <div className="space-y-3">
            <p className="nh-hint">Select everything that applies.</p>
            <ul className="nh-list" role="list">
              {currentFollowUps.map(opt => {
                const on = journey.followUps.includes(opt.id);
                return (
                  <li key={opt.id}>
                    <button type="button" onClick={() => toggleFollowUp(opt.id)} aria-pressed={on} className={`nh-opt-btn ${on ? "nh-opt-btn--on" : ""}`}>
                      <span className={`nh-check ${on ? "nh-check--on" : ""}`} aria-hidden="true">
                        {on && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </span>
                      <span className="nh-opt-label">{opt.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="pt-1">
              <label htmlFor="nh-desc-f" className="nh-field-label">Additional detail <span className="nh-optional">(optional)</span></label>
              <textarea id="nh-desc-f" rows={2} value={journey.description} onChange={e => setJourney(p => ({ ...p, description: e.target.value }))} placeholder="Any specific requirements…" className="nh-textarea"/>
            </div>
          </div>
        )}

        {/* STEP 2 (something else): free text */}
        {step === "description" && isSomethingElse && (
          <div className="space-y-3">
            <p className="nh-hint">That&apos;s fine. Tell us a little about your challenge and we&apos;ll help you work out the next step.</p>
            <div>
              <label htmlFor="nh-desc-o" className="nh-field-label">What do you have in mind?</label>
              <textarea id="nh-desc-o" rows={5} value={journey.description} onChange={e => setJourney(p => ({ ...p, description: e.target.value }))} placeholder="Describe your business challenge…" className="nh-textarea" autoFocus/>
            </div>
          </div>
        )}

        {/* STEP 3: Review */}
        {step === "review" && journey.category && (
          <div className="space-y-3">
            <div className="nh-review-card">
              <div className="nh-review-row">
                <span className="nh-review-key">Service</span>
                <span className="nh-review-val">{getCategoryLabel(journey.category)}</span>
              </div>
              {journey.followUps.length > 0 && (
                <div className="nh-review-row">
                  <span className="nh-review-key">Requirements</span>
                  <ul className="nh-review-list">
                    {journey.followUps.map(id => (
                      <li key={id}>{followUpOptions[journey.category!]?.find(o => o.id === id)?.label ?? id}</li>
                    ))}
                  </ul>
                </div>
              )}
              {journey.description.trim() && (
                <div className="nh-review-row">
                  <span className="nh-review-key">Details</span>
                  <span className="nh-review-val nh-review-desc">{journey.description.trim()}</span>
                </div>
              )}
            </div>
            <p className="nh-review-note">
              WhatsApp will open with your enquiry ready. Review it, then press Send.
            </p>
          </div>
        )}
      </div>

      {/* ── FOOTER ── */}
      <div className="nh-panel-footer">
        {/* Back + restart */}
        {step !== "categories" && (
          <div className="flex items-center justify-between mb-2.5">
            <button type="button" onClick={() => {
              if (step === "follow-up")  setStep("categories");
              else if (step === "description") setStep(isSomethingElse ? "categories" : "follow-up");
              else if (step === "review") setStep(isSomethingElse ? "description" : "follow-up");
            }} className="nh-back-btn">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
              Back
            </button>
            <button type="button" onClick={restart} className="nh-restart-btn">Start over</button>
          </div>
        )}

        {/* Advance / WhatsApp actions */}
        {step === "categories" && (
          <a href="https://wa.me/256757632884" target="_blank" rel="noopener noreferrer" className="nh-wa-secondary">
            <WaIcon/> Talk to HandzJ on WhatsApp
          </a>
        )}

        {(step === "follow-up" || step === "description") && (
          <button type="button" onClick={() => setStep("review")} className="nh-primary-btn"
            disabled={isSomethingElse && step === "description" && !journey.description.trim()}>
            Review enquiry
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        )}

        {step === "review" && (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="nh-wa-btn">
            <WaIcon size={17}/> Send enquiry to HandzJ on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

function WaIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
