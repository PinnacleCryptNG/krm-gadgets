"use client";

import { useId, useState, type FormEvent } from "react";

import { DemoCheckoutNotice } from "@/components/checkout/DemoCheckoutNotice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/components/cart/CartProvider";

export function CheckoutForm() {
  const { isEmpty } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const ids = {
    name: useId(),
    email: useId(),
    phone: useId(),
    address: useId(),
    city: useId(),
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isEmpty) return;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-8" noValidate>
      <section>
        <h2 className="font-heading text-base font-semibold">Contact Information</h2>
        <div className="mt-4 grid gap-4">
          <Field id={ids.name} label="Name" autoComplete="name" />
          <Field id={ids.email} label="Email" type="email" autoComplete="email" />
          <Field id={ids.phone} label="Phone" type="tel" autoComplete="tel" />
        </div>
      </section>

      <section>
        <h2 className="font-heading text-base font-semibold">Delivery Information</h2>
        <div className="mt-4 grid gap-4">
          <Field id={ids.address} label="Address" autoComplete="street-address" />
          <Field id={ids.city} label="City" autoComplete="address-level2" />
        </div>
      </section>

      <div className="flex flex-col gap-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isEmpty}>
          Continue to Payment
        </Button>
        {submitted ? (
          <DemoCheckoutNotice />
        ) : (
          <p className="text-xs text-muted-foreground">
            Fields are for presentation only. Nothing is sent or stored.
          </p>
        )}
      </div>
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
