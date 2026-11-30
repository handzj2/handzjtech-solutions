"use client";

import { useMemo, useState } from "react";
import Button from "@/components/Button";
import {
  diagnosticConfig,
  problemExamples,
  industryOptions,
  frequencyOptions,
  buildAssessment,
  formatAssessmentForHandoff,
  type DiagnosticAnswers,
  type AssessmentResult,
} from "@/lib/diagnostic";
import { contact } from "@/lib/content";

const emptyAnswers: DiagnosticAnswers = {
  problemText: "",
  businessName: "",
  industry: "",
  currentProcess: "",
  existingTools: "",
  mainDifficulty: "",
  frequency: "",
  whoAffected: "",
  desiredOutcome: "",
};

const STEPS = [
  { id: 1, label: "The problem" },
  { id: 2, label: "Your context" },
  { id: 3, label: "Assessment" },
  { id: 4, label: "Next step" },
] as const;

function fieldClass() {
  return "mt-2 w-full rounded border border-mist bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";
}

function labelClass() {
  return "block text-sm font-medium text-ink";
}

function hintClass() {
  return "mt-1 text-xs text-ink/55";
}

export default function DiagnosticWizard() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<DiagnosticAnswers>(emptyAnswers);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [step1Error, setStep1Error] = useState<string | null>(null);

  const progressPct = useMemo(() => (step / STEPS.length) * 100, [step]);

  function update<K extends keyof DiagnosticAnswers>(
    key: K,
    value: DiagnosticAnswers[K]
  ) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function goToAssessment() {
    if (!answers.problemText.trim() || answers.problemText.trim().length < 20) {
      setStep1Error(
        "Please describe the problem in a few sentences (at least 20 characters) so we can give useful guidance."
      );
      return;
    }
    setStep1Error(null);
    const assessment = buildAssessment(answers);
    setResult(assessment);
    setStep(3);
  }

  const handoffText = useMemo(
    () => (result ? formatAssessmentForHandoff(answers, result) : ""),
    [result, answers]
  );

  const whatsappHref = useMemo(() => {
    if (!result) return `https://wa.me/${contact.whatsapp.raw}`;
    return `https://wa.me/${contact.whatsapp.raw}?text=${encodeURIComponent(handoffText)}`;
  }, [result, handoffText]);

  const mailtoHref = useMemo(() => {
    if (!result) return `mailto:${contact.email}`;
    const subject = encodeURIComponent(
      `${diagnosticConfig.displayName} — ${answers.businessName.trim() || "enquiry"}`
    );
    const body = encodeURIComponent(handoffText);
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }, [result, answers.businessName, handoffText]);

  return (
    <div className="rounded border border-mist bg-white">
      {/* Progress */}
      <div className="border-b border-mist px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">
            {diagnosticConfig.shortName}
          </p>
          <p className="text-xs text-ink/55">
            Step {step} of {STEPS.length}
          </p>
        </div>
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-mist"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-label="Diagnostic progress"
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {STEPS.map((s) => (
            <li
              key={s.id}
              className={`text-xs ${
                s.id === step
                  ? "font-semibold text-brand"
                  : s.id < step
                    ? "text-ink/70"
                    : "text-ink/40"
              }`}
            >
              {s.label}
            </li>
          ))}
        </ol>
      </div>

      <div className="px-5 py-8 sm:px-8 sm:py-10">
        {/* Step 1 — Problem */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Start with the business problem
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                {diagnosticConfig.intro}
              </p>
            </div>

            <div>
              <label htmlFor="problemText" className={labelClass()}>
                Describe what is not working
              </label>
              <p className={hintClass()}>
                Use ordinary language. You do not need to know which technology
                is required.
              </p>
              <textarea
                id="problemText"
                name="problemText"
                rows={5}
                value={answers.problemText}
                onChange={(e) => update("problemText", e.target.value)}
                className={fieldClass()}
                placeholder="Example: We struggle to reconcile mobile money payments with our sales records at the end of each day."
                aria-invalid={!!step1Error}
                aria-describedby={step1Error ? "problem-error" : undefined}
              />
              {step1Error ? (
                <p id="problem-error" className="mt-2 text-sm text-red-700" role="alert">
                  {step1Error}
                </p>
              ) : null}
            </div>

            <div>
              <p className="text-xs font-medium text-ink/60">
                Common situations (optional — tap to add wording)
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {problemExamples.map((example) => (
                  <li key={example}>
                    <button
                      type="button"
                      className="rounded border border-mist bg-ivory px-3 py-1.5 text-left text-xs text-ink/80 transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      onClick={() => {
                        const next = answers.problemText.trim()
                          ? `${answers.problemText.trim()} ${example}`
                          : example;
                        update("problemText", next);
                        setStep1Error(null);
                      }}
                    >
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                type="button"
                onClick={() => {
                  if (!answers.problemText.trim() || answers.problemText.trim().length < 20) {
                    setStep1Error(
                      "Please describe the problem in a few sentences (at least 20 characters) so the next steps are useful."
                    );
                    return;
                  }
                  setStep1Error(null);
                  setStep(2);
                }}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 2 — Context */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Understand the business context
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                A few details help us distinguish process issues from software,
                integration or automation needs. Skip anything you prefer not
                to share.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="businessName" className={labelClass()}>
                  Business name
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  value={answers.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                  className={fieldClass()}
                />
              </div>

              <div>
                <label htmlFor="industry" className={labelClass()}>
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={answers.industry}
                  onChange={(e) =>
                    update("industry", e.target.value as DiagnosticAnswers["industry"])
                  }
                  className={fieldClass()}
                >
                  <option value="">Select…</option>
                  {industryOptions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="frequency" className={labelClass()}>
                  How often does this problem show up?
                </label>
                <select
                  id="frequency"
                  name="frequency"
                  value={answers.frequency}
                  onChange={(e) =>
                    update(
                      "frequency",
                      e.target.value as DiagnosticAnswers["frequency"]
                    )
                  }
                  className={fieldClass()}
                >
                  <option value="">Select…</option>
                  {frequencyOptions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="currentProcess" className={labelClass()}>
                  How does the work happen today?
                </label>
                <textarea
                  id="currentProcess"
                  name="currentProcess"
                  rows={3}
                  value={answers.currentProcess}
                  onChange={(e) => update("currentProcess", e.target.value)}
                  className={fieldClass()}
                  placeholder="Briefly: steps people take, paper, WhatsApp, spreadsheets, software…"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="existingTools" className={labelClass()}>
                  Existing tools or systems
                </label>
                <textarea
                  id="existingTools"
                  name="existingTools"
                  rows={2}
                  value={answers.existingTools}
                  onChange={(e) => update("existingTools", e.target.value)}
                  className={fieldClass()}
                  placeholder="e.g. Excel, a POS, mobile money statements, lending software, none yet"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="mainDifficulty" className={labelClass()}>
                  Main operational difficulty
                </label>
                <textarea
                  id="mainDifficulty"
                  name="mainDifficulty"
                  rows={2}
                  value={answers.mainDifficulty}
                  onChange={(e) => update("mainDifficulty", e.target.value)}
                  className={fieldClass()}
                  placeholder="What hurts most — time, errors, lost sales, compliance, staff load?"
                />
              </div>

              <div>
                <label htmlFor="whoAffected" className={labelClass()}>
                  Who is affected?
                </label>
                <input
                  id="whoAffected"
                  name="whoAffected"
                  type="text"
                  value={answers.whoAffected}
                  onChange={(e) => update("whoAffected", e.target.value)}
                  className={fieldClass()}
                  placeholder="Owner, cashiers, field staff, finance…"
                />
              </div>

              <div>
                <label htmlFor="desiredOutcome" className={labelClass()}>
                  What do you want to improve?
                </label>
                <input
                  id="desiredOutcome"
                  name="desiredOutcome"
                  type="text"
                  value={answers.desiredOutcome}
                  onChange={(e) => update("desiredOutcome", e.target.value)}
                  className={fieldClass()}
                  placeholder="Fewer errors, faster close, one source of truth…"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="button" onClick={goToAssessment}>
                See preliminary assessment
              </Button>
            </div>
            <p className="text-xs text-ink/50">
              You can go back and refine the problem description if needed.
            </p>
          </div>
        )}

        {/* Step 3 — Assessment */}
        {step === 3 && result && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Preliminary assessment
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                {diagnosticConfig.disclaimer}
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded border border-mist bg-ivory p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Problem summary
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {result.problemSummary}
                </p>
              </div>
              <div className="rounded border border-mist bg-ivory p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Likely operational bottleneck
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {result.likelyBottleneck}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink">
                Potential contributing factors
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/75">
                {result.contributingFactors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-brand/30 bg-brand/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Recommended first intervention
              </p>
              <p className="mt-2 text-base font-semibold text-ink">
                {result.interventionLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {result.interventionRationale}
              </p>
              <p className="mt-3 text-xs text-ink/55">
                Custom software is not the default answer. The intervention
                follows the problem.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Information still needed
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/75">
                  {result.informationStillNeeded.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Priority notes</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/75">
                  {result.priorityNotes.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink">Suggested next step</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">
                {result.suggestedNextStep}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button type="button" onClick={() => setStep(4)}>
                Continue to engagement
              </Button>
            </div>
          </div>
        )}

        {/* Step 4 — Convert */}
        {step === 4 && result && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Start a conversation with HandzJ
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                Share the preliminary assessment so we can follow up on the
                actual problem you described — not a generic enquiry. This site
                does not host a form backend yet; WhatsApp and email open with
                your diagnostic summary ready to send.
              </p>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Initial conversation",
                "Paid diagnostic where appropriate",
                "Recommendations",
                "Approved implementation",
                "Ongoing support",
              ].map((label, i) => (
                <li
                  key={label}
                  className="rounded border border-mist bg-ivory px-4 py-3 text-sm text-ink"
                >
                  <span className="font-semibold text-brand">{i + 1}.</span>{" "}
                  {label}
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button href={whatsappHref} external>
                Send via WhatsApp ({contact.whatsapp.display})
              </Button>
              <Button href={mailtoHref} variant="secondary">
                Send via email ({contact.email})
              </Button>
              <Button href="/contact?intent=diagnostic" variant="secondary">
                Contact page
              </Button>
            </div>

            <p className="max-w-2xl text-xs leading-relaxed text-ink/50">
              By contacting us you agree that HandzJ may use the details you
              send to respond to this enquiry. See our{" "}
              <a
                href="/privacy-policy"
                className="underline decoration-mist underline-offset-2 hover:text-brand"
              >
                Privacy Policy
              </a>
              . No automated guarantee of response time is made on this page.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="secondary" onClick={() => setStep(3)}>
                Back to assessment
              </Button>
              <button
                type="button"
                className="text-sm font-medium text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => {
                  setAnswers(emptyAnswers);
                  setResult(null);
                  setStep(1);
                  setStep1Error(null);
                }}
              >
                Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
