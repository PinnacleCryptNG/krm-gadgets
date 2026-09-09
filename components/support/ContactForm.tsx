"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactCopy } from "@/data/business";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const ids = {
    name: useId(),
    email: useId(),
    phone: useId(),
    message: useId(),
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex min-w-0 flex-col gap-4 rounded-lg border border-border p-5 sm:p-6"
    >
      <h2 className="font-heading text-base font-semibold">{contactCopy.formIntro}</h2>
      <Field id={ids.name} label="Name" autoComplete="name" />
      <Field id={ids.email} label="Email" type="email" autoComplete="email" />
      <Field id={ids.phone} label="Phone" type="tel" autoComplete="tel" />
      <div className="grid gap-1.5">
        <label htmlFor={ids.message} className="text-sm font-medium">
          Message
        </label>
        <Textarea id={ids.message} name="message" className="min-h-32 rounded-md" />
      </div>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send Message
      </Button>
      {submitted ? (
        <p className="text-xs leading-relaxed text-muted-foreground" role="status">
          {contactCopy.formNote}
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-muted-foreground">
          Fields are for presentation only. Nothing is sent or stored.
        </p>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={id}
        name={label.toLowerCase()}
        type={type}
        autoComplete={autoComplete}
        className="h-11 rounded-md"
      />
    </div>
  );
}
