"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SubscribeFormProps {
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  pendingMessage: string;
}

export function SubscribeForm({
  emailLabel,
  emailPlaceholder,
  submitLabel,
  pendingMessage,
}: SubscribeFormProps) {
  const [message, setMessage] = useState("");

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage(pendingMessage);
      }}
    >
      <label htmlFor="footer-email" className="sr-only">
        {emailLabel}
      </label>
      <input
        id="footer-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder={emailPlaceholder}
        className="h-12 w-full rounded-lg border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none focus:ring-3 focus:ring-white/15"
      />
      <Button type="submit" variant="light" size="lg" className="w-full">
        {submitLabel}
        <ArrowRight aria-hidden="true" />
      </Button>
      {message ? (
        <p role="status" className="text-sm leading-6 text-white/60">
          {message}
        </p>
      ) : null}
    </form>
  );
}
