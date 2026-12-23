"use client";

import { useRef, useState } from "react";
import { club } from "@/lib/club";

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const phone = String(data.get("phone")).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (!String(data.get("name")).trim()) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(String(data.get("email")).trim())) errors.email = "Enter an email like name@example.com.";
  if (phone.length !== 10) errors.phone = "Enter a 10-digit phone number.";
  return errors;
}

/** Demo form: it validates and shows the final state, but sends nothing until the club chooses where leads go. */
export function TrialForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(new FormData(event.currentTarget));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLInputElement | null)?.focus();
    else setDone(true);
  };

  if (done) {
    return (
      <div className="form-done" role="status">
        <h2>You&rsquo;re in.</h2>
        <p>We&rsquo;ll call you to set up your first visit.</p>
        <p className="form-note">
          Preview site: this form is not connected yet, so nothing was sent. To book today, call{" "}
          <a href={club.phoneHref}>{club.phone}</a>.
        </p>
      </div>
    );
  }

  const field = (name: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      {field("name", "Name", { autoComplete: "name" })}
      {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" })}
      {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
      <label className="check">
        <input type="checkbox" name="sms" />
        <span>Text me about my trial. Optional. Message and data rates may apply.</span>
      </label>
      <button type="submit" className="button button-primary">
        Get my free trial
      </button>
    </form>
  );
}
