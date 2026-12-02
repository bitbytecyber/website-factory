"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { submitContact } from "@/app/contact/actions";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/config/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

const fieldClass =
  "h-12 rounded-md border-input bg-paper px-4 text-base shadow-none focus-visible:border-ink focus-visible:ring-0 md:text-base";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-destructive">
      <CircleAlert aria-hidden="true" className="size-4" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const { form: copy } = contactContent;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", company: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit((values) => {
    setStatus({ kind: "idle" });
    startTransition(async () => {
      try {
        const result = await submitContact(values);
        if (result.status === "success") {
          reset();
          setStatus({ kind: "success" });
          return;
        }
        if (result.status === "invalid") {
          for (const [field, messages] of Object.entries(result.fieldErrors)) {
            if (messages?.[0]) setError(field as keyof ContactInput, { message: messages[0] });
          }
          return;
        }
        setStatus({ kind: "error", message: result.message });
      } catch {
        setStatus({ kind: "error", message: copy.errorBody });
      }
    });
  });

  if (status.kind === "success") {
    return (
      <div role="status" className="border-l-2 border-moss bg-paper-deep p-8">
        <CircleCheck aria-hidden="true" className="size-8 text-moss" />
        <h2 className="mt-4 font-display text-3xl tracking-tight">{copy.successTitle}</h2>
        <p className="mt-3 text-muted-foreground">{copy.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="link-underline mt-6 text-sm font-medium"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-note" className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor="name" className="mb-2.5">
            Name
          </Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="email" className="mb-2.5">
            Work email
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </div>

      <div>
        <Label htmlFor="company" className="mb-2.5">
          Company <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="company"
          autoComplete="organization"
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={errors.company ? "company-error" : undefined}
          className={fieldClass}
          {...register("company")}
        />
        <FieldError id="company-error" message={errors.company?.message} />
      </div>

      <fieldset aria-describedby={errors.engagement ? "engagement-error" : undefined}>
        <legend className="mb-3 text-sm font-medium">What kind of engagement?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {copy.budgetOptions.map((option) => (
            <label
              key={option.value}
              className="flex h-12 cursor-pointer items-center gap-3 rounded-md border border-input bg-paper px-4 text-sm transition-colors has-[:checked]:border-ink has-[:checked]:bg-paper-deep has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal"
            >
              <input
                type="radio"
                value={option.value}
                className="size-4 accent-[var(--color-ink)]"
                {...register("engagement")}
              />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError id="engagement-error" message={errors.engagement?.message} />
      </fieldset>

      <div>
        <Label htmlFor="message" className="mb-2.5">
          What are you trying to achieve?
        </Label>
        <Textarea
          id="message"
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          className={cn(fieldClass, "h-auto min-h-40 py-3")}
          {...register("message")}
        />
        {errors.message ? (
          <FieldError id="message-error" message={errors.message.message} />
        ) : (
          <p id="message-hint" className="mt-2 text-sm text-muted-foreground">
            The process, the systems involved and any constraints are all useful.
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status.kind === "error" ? (
        <div role="alert" className="flex gap-3 border-l-2 border-destructive bg-paper-deep p-4 text-sm">
          <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-destructive" />
          <p>
            {status.message}{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="link-underline">
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-muted-foreground">
          We use your details only to reply to this enquiry.
        </p>
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 font-medium text-paper transition-colors hover:bg-signal disabled:cursor-wait disabled:opacity-70"
        >
          {isPending ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              {copy.submitLabel}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
