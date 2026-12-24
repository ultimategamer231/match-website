"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { submitForm, type FormState } from "@/app/actions/forms";
import { forms, type FieldDef, type FormId } from "@/lib/forms/definitions";
import { ELAPSED_FIELD, HONEYPOT_FIELD } from "@/lib/forms/spam";
import { validateForm, type FieldErrors, type FormValues } from "@/lib/forms/validate";
import styles from "./InquiryForm.module.css";

export type FormText = {
  notDeliveredNotice: string;
  thankYouHeading: string;
  thankYouDelivered: string;
  thankYouNotDelivered: string;
  errorHeading: string;
  failed: string;
  tooFast: string;
  rateLimited: string;
  sendAnother: string;
  sending: string;
};

type Props = {
  formId: FormId;
  text: FormText;
  /** True while FORM_DELIVERY is "none": the page says messages are not delivered yet. */
  notDelivered: boolean;
  /** Shown above the tick box (contact form privacy notice). */
  notice?: React.ReactNode;
};

const empty = (id: FormId): FormValues => Object.fromEntries(forms[id].fields.map((f) => [f.name, ""]));
const valuesOf = (s: FormState, id: FormId) => (s.status === "invalid" || s.status === "error" ? { ...empty(id), ...s.values } : empty(id));

export function InquiryForm({ formId, text, notDelivered, notice }: Props) {
  const def = forms[formId];
  const uid = useId();
  const fieldId = (name: string) => `${formId}-${name}`;
  const [state, formAction, pending] = useActionState(submitForm, { status: "idle" } as FormState);
  const [values, setValues] = useState<FormValues>(() => valuesOf(state, formId));
  const [errors, setErrors] = useState<FieldErrors>(state.status === "invalid" ? state.errors : {});
  const [showThanks, setShowThanks] = useState(state.status === "accepted");
  const elapsedRef = useRef<HTMLInputElement>(null);
  const shownAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  // Take in each new answer from the server.
  const [seen, setSeen] = useState(state);
  if (state !== seen) {
    setSeen(state);
    if (state.status === "invalid") {
      setErrors(state.errors);
      setValues(valuesOf(state, formId));
    }
    if (state.status === "error") setValues(valuesOf(state, formId));
    if (state.status === "accepted") setShowThanks(true);
  }

  // When the form appears (and again after "Send another"), note the time for the spam timing check.
  useEffect(() => {
    if (!showThanks) shownAt.current = performance.now();
  }, [showThanks]);
  useEffect(() => {
    if (showThanks) thanksRef.current?.focus();
  }, [showThanks]);
  useEffect(() => {
    if ((state.status === "invalid" || state.status === "error") && !pending) summaryRef.current?.focus();
  }, [state, pending]);

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)));
  };

  // With JavaScript, send the form ourselves: React's automatic form reset after
  // <form action> would untick checkboxes and empty hidden fields. Without
  // JavaScript the browser posts the form to the same server action.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (elapsedRef.current) elapsedRef.current.value = String(Math.round(performance.now() - shownAt.current));
    const result = validateForm(formId, values);
    if (!result.ok) {
      setErrors(result.errors);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  };

  if (showThanks) {
    const delivered = state.status === "accepted" && state.delivered;
    return (
      <div className={styles.thanks} role="status">
        <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
          <circle cx="36" cy="36" r="36" fill="var(--color-green)" />
          <path d="M20 37l11 11 21-23" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 ref={thanksRef} tabIndex={-1} className={styles.title}>
          {text.thankYouHeading}
        </h2>
        <p className={styles.thanksText}>{delivered ? text.thankYouDelivered : text.thankYouNotDelivered}</p>
        <button
          type="button"
          className={styles.secondary}
          onClick={() => {
            setValues(empty(formId));
            setErrors({});
            setShowThanks(false);
          }}
        >
          {text.sendAnother}
        </button>
      </div>
    );
  }

  const errorList = def.fields.filter((f) => errors[f.name]);
  const serverProblem = state.status === "error" && !pending ? text[state.reason === "failed" ? "failed" : state.reason === "too-fast" ? "tooFast" : "rateLimited"] : null;

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`} className={styles.form}>
      <h2 id={`${uid}-title`} className={`${styles.title} ${styles.wide}`}>
        {def.title}
      </h2>

      {notDelivered && (
        <p className={`${styles.preview} ${styles.wide}`}>
          <strong>Preview:</strong> {text.notDeliveredNotice}
        </p>
      )}

      {(errorList.length > 0 || serverProblem) && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className={`${styles.summary} ${styles.wide}`} aria-labelledby={`${uid}-errors`}>
          <h3 id={`${uid}-errors`} className={styles.summaryTitle}>
            {text.errorHeading}
          </h3>
          {serverProblem && <p>{serverProblem}</p>}
          {errorList.length > 0 && (
            <ul>
              {errorList.map((f) => (
                <li key={f.name}>
                  <a href={`#${fieldId(f.name)}`}>{errors[f.name]}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <input type="hidden" name="formId" value={formId} />
      <input ref={elapsedRef} type="hidden" name={ELAPSED_FIELD} defaultValue="" />
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={`${uid}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input id={`${uid}-${HONEYPOT_FIELD}`} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {def.fields.map((f) => (
        <Field
          key={f.name}
          field={f}
          id={fieldId(f.name)}
          value={values[f.name] ?? ""}
          error={errors[f.name]}
          onChange={(v) => set(f.name, v)}
          before={f.kind === "checkbox" ? notice : undefined}
        />
      ))}

      <div className={styles.wide}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? text.sending : def.submitLabel}
        </button>
      </div>
    </form>
  );
}

function Field({ field: f, id, value, error, onChange, before }: { field: FieldDef; id: string; value: string; error?: string; onChange: (v: string) => void; before?: React.ReactNode }) {
  const errorId = `${id}-error`;
  const common = {
    id,
    name: f.name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": f.required || undefined,
  };
  const errorText = error && (
    <p id={errorId} className={styles.error}>
      <span className="visually-hidden">Error: </span>
      {error}
    </p>
  );

  if (f.kind === "checkbox") {
    return (
      <div className={`${styles.wide} ${styles.checkField}`}>
        {before}
        {errorText}
        <label htmlFor={id} className={styles.check}>
          <input {...common} type="checkbox" checked={value === "on"} onChange={(e) => onChange(e.target.checked ? "on" : "")} className={styles.checkbox} />
          <span>{f.label}</span>
        </label>
      </div>
    );
  }

  const label = (
    <label htmlFor={id} className={styles.label}>
      {f.label}
      {!f.required && <span className={styles.optional}> (optional)</span>}
    </label>
  );

  return (
    <div className={`${styles.field} ${f.wide ? styles.wide : ""}`}>
      {label}
      {errorText}
      {f.kind === "textarea" ? (
        <textarea {...common} rows={5} value={value} maxLength={f.max} onChange={(e) => onChange(e.target.value)} className={styles.input} />
      ) : f.kind === "select" ? (
        <select {...common} value={value} onChange={(e) => onChange(e.target.value)} className={styles.input}>
          <option value="">Choose one</option>
          {f.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={f.kind}
          value={value}
          maxLength={f.max}
          autoComplete={f.autoComplete ?? "off"}
          inputMode={f.kind === "tel" ? "tel" : f.kind === "email" ? "email" : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={styles.input}
        />
      )}
    </div>
  );
}
