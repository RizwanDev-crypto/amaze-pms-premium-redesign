"use client";

import { FormEvent, useState } from "react";
import { Icon } from "./icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input required name="name" placeholder="Your full name" />
        </label>
        <label>
          <span>Company</span>
          <input name="company" placeholder="Company name" />
        </label>
        <label>
          <span>Work email</span>
          <input required type="email" name="email" placeholder="name@company.com" />
        </label>
        <label>
          <span>Phone</span>
          <input required type="tel" name="phone" placeholder="+91 00000 00000" />
        </label>
      </div>
      <label>
        <span>How can we help?</span>
        <textarea name="message" rows={4} placeholder="Tell us about your property, location and services required." />
      </label>
      <button className="primary-button form-submit" type="submit">
        {sent ? "Request received" : "Request a proposal"}
        <Icon name={sent ? "check" : "arrow"} />
      </button>
      <p className="form-note" aria-live="polite">
        {sent
          ? "Thank you — this demo form is ready to connect to your preferred CRM or email API."
          : "By submitting, you agree to be contacted about Amaze PMS services."}
      </p>
    </form>
  );
}
