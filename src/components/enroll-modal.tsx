"use client";

import { FormEvent, useState } from "react";
import { X } from "lucide-react";

import { ADMISSIONS_EMAIL, REFUND_POLICY } from "@/constants/site";
import { BRANCH_OPTIONS, COLLEGE_OPTIONS } from "@/constants/colleges";
import { TRACKS, formatInr } from "@/constants/tracks";
import { Button } from "@/components/button";
import { Field, INPUT_CLASS } from "@/components/field";
import { useEnroll } from "@/providers/enroll-context";

import type { EnrollPayload, TrackId } from "@/types/site";

const INITIAL: EnrollPayload = {
  fullName: "",
  whatsapp: "",
  email: "",
  college: "",
  branchYear: BRANCH_OPTIONS[0],
  track: "3m",
  isGroup: false,
};

const buildMailto = (payload: EnrollPayload): string => {
  const track = TRACKS.find((item) => item.id === payload.track);
  const subject = encodeURIComponent(`Enrollment: ${payload.fullName}`);
  const body = encodeURIComponent(
    [
      `Name: ${payload.fullName}`,
      `WhatsApp: ${payload.whatsapp}`,
      `Email: ${payload.email}`,
      `College: ${payload.college}`,
      `Branch: ${payload.branchYear}`,
      `Track: ${track?.title ?? payload.track}`,
      `Group of 3+: ${payload.isGroup ? "yes" : "no"}`,
    ].join("\n"),
  );
  return `mailto:${ADMISSIONS_EMAIL}?subject=${subject}&body=${body}`;
};

export const EnrollModal = () => {
  const { isOpen, track, closeEnroll } = useEnroll();

  if (!isOpen) {
    return null;
  }

  return <EnrollDialog key={track} track={track} onClose={closeEnroll} />;
};

interface EnrollDialogProps {
  track: TrackId;
  onClose: () => void;
}

const EnrollDialog = ({ track, onClose }: EnrollDialogProps) => {
  const [form, setForm] = useState<EnrollPayload>({ ...INITIAL, track });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildMailto({ ...form, track: form.track || track });
    setSubmitted(true);
  };

  const setField = <Key extends keyof EnrollPayload>(
    key: Key,
    value: EnrollPayload[Key],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-canvas/80 p-4 backdrop-blur-md md:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-title"
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-outline-subtle bg-surface-container shadow-[var(--shadow-card)]">
        <header className="flex items-center justify-between border-b border-outline-subtle bg-surface-high p-6">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Cohort admissions
            </p>
            <h2 id="enroll-title" className="mt-0.5 font-sans text-lg font-bold">
              Apply for the next floor
            </h2>
          </div>
          <Button variant="icon" aria-label="Close enrollment" onClick={onClose}>
            <X size={18} strokeWidth={2} />
          </Button>
        </header>
        <form className="space-y-4 p-6" onSubmit={onSubmit}>
          {submitted ? (
            <p className="rounded-xl border border-secondary/30 bg-secondary/10 p-4 font-mono text-xs text-secondary">
              Your mail client should open. If it does not, write {ADMISSIONS_EMAIL}.
            </p>
          ) : null}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Full name">
              <input
                required
                value={form.fullName}
                onChange={(event) => setField("fullName", event.target.value)}
                className={INPUT_CLASS}
                placeholder="Your name"
              />
            </Field>
            <Field label="WhatsApp number">
              <input
                required
                type="tel"
                value={form.whatsapp}
                onChange={(event) => setField("whatsapp", event.target.value)}
                className={INPUT_CLASS}
                placeholder="+91"
              />
            </Field>
          </div>
          <Field label="Email">
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setField("email", event.target.value)}
              className={INPUT_CLASS}
              placeholder="you@college.edu.in"
            />
          </Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="College">
              <input
                required
                list="college-list"
                value={form.college}
                onChange={(event) => setField("college", event.target.value)}
                className={INPUT_CLASS}
                placeholder="Select or type"
              />
              <datalist id="college-list">
                {COLLEGE_OPTIONS.map((college) => (
                  <option key={college} value={college} />
                ))}
              </datalist>
            </Field>
            <Field label="Branch and year">
              <select
                className={INPUT_CLASS}
                value={form.branchYear}
                onChange={(event) => setField("branchYear", event.target.value)}
              >
                {BRANCH_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Program track">
            <select
              className={INPUT_CLASS}
              value={form.track}
              onChange={(event) => setField("track", event.target.value as TrackId)}
            >
              {TRACKS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} ({formatInr(item.listPrice)})
                </option>
              ))}
            </select>
          </Field>
          <label className="flex min-h-11 items-center gap-2.5 text-xs text-on-surface">
            <input
              type="checkbox"
              className="h-4 w-4 rounded accent-primary-strong"
              checked={form.isGroup}
              onChange={(event) => setField("isGroup", event.target.checked)}
            />
            Applying as a group of 3+ (group rate)
          </label>
          <p className="font-mono text-[11px] leading-relaxed text-on-surface-muted">
            {REFUND_POLICY}
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Submit application</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
