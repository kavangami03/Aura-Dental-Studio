"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const field =
  "mt-2 block min-h-12 w-full rounded-btn border border-line-strong bg-canvas px-4 py-3 text-body text-ink transition-colors placeholder:text-muted hover:border-ink focus:border-primary";
const label = "block text-small font-semibold text-ink";
const chip =
  "inline-flex min-h-11 cursor-pointer items-center rounded-btn border border-line-strong px-4 text-small font-medium text-copy transition-colors hover:border-ink has-checked:border-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring";

const reasons = [
  "Checkup & cleaning",
  "Dental implants",
  "Tooth pain or emergency",
  "Cosmetic dentistry",
  "Second opinion",
  "Something else",
];

/**
 * Appointment request form. There is no form-sending service yet, so on submit it opens the
 * visitor's email app with the request written out to the practice inbox (nothing is stored on
 * this site). Swap handleSubmit for a server action once the practice picks a provider.
 */
export function ContactForm({
  email,
  phone,
  phoneHref,
}: {
  email: string;
  phone: string;
  phoneHref: string;
}) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const name = `${v("firstName")} ${v("lastName")}`.trim();
    const body = [
      `Name: ${name}`,
      `Phone: ${v("phone")}`,
      `Email: ${v("email")}`,
      `Patient: ${v("patient")}`,
      `Reason: ${v("reason")}`,
      `Best time to call: ${v("time")}`,
      "",
      v("message"),
    ].join("\n");
    const subject = `Appointment request from ${name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CircleCheck aria-hidden className="size-10 text-accent" />
        <h3 className="type-h3">Almost done</h3>
        <p className="max-w-lg type-body">
          Your email app should now be open with your request written out. Press send and our team
          will call you to confirm a time. If nothing opened, call us at{" "}
          <a href={phoneHref} className="font-semibold link">
            {phone}
          </a>
          .
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Edit my request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-x-5 gap-y-5 max-bp576:grid-cols-1"
    >
      <div>
        <label htmlFor="cf-first" className={label}>
          First name
        </label>
        <input
          id="cf-first"
          name="firstName"
          required
          autoComplete="given-name"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-last" className={label}>
          Last name
        </label>
        <input id="cf-last" name="lastName" required autoComplete="family-name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>
          Phone
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" className={field} />
      </div>

      <fieldset className="col-span-full">
        <legend className={label}>Are you a new or current patient?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["New patient", "Current patient"].map((o, i) => (
            <label key={o} className={chip}>
              <input
                type="radio"
                name="patient"
                value={o}
                defaultChecked={i === 0}
                className="sr-only"
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="cf-reason" className={label}>
          Reason for your visit
        </label>
        <select id="cf-reason" name="reason" className={field} defaultValue={reasons[0]}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="cf-time" className={label}>
          Best time to call you
        </label>
        <select id="cf-time" name="time" className={field} defaultValue="Any time">
          {["Any time", "Morning", "Afternoon"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="col-span-full">
        <label htmlFor="cf-message" className={label}>
          Anything we should know? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id="cf-message" name="message" rows={4} className={`${field} resize-y`} />
        <p className="mt-2 type-small text-muted">
          Please keep medical details brief. We will go over everything when we call.
        </p>
      </div>

      <div className="col-span-full flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <Button type="submit">
          Send request <Send aria-hidden />
        </Button>
        <p className="type-small text-muted">
          Prefer to talk?{" "}
          <a href={phoneHref} className="font-semibold link text-ink">
            {phone}
          </a>
        </p>
      </div>
    </form>
  );
}
