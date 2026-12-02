import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { submitContact } from "../api/contact";
import { trackEvent } from "../lib/events";
import { ContactPayload } from "../types/api";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  purpose: z.enum(["job", "freelance", "general"]),
  company: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().trim().min(20, "Please share at least 20 characters"),
  website: z.string().optional()
});

export function ContactForm() {
  const formId = useId();
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactPayload>({ resolver: zodResolver(schema), defaultValues: { purpose: "job" } });

  async function onSubmit(values: ContactPayload) {
    setSubmitState("idle");
    setStatusMessage("");
    try {
      const response = await submitContact(values);
      trackEvent("contact_submitted", { purpose: values.purpose, status: response.status });
      if (response.status === "error") throw new Error(response.message);
      if (!response.stored && !response.email_sent) {
        throw new Error("Your message could not be delivered. Please try again or email me directly.");
      }
      setStatusMessage(response.message);
      setSubmitState("success");
      reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Contact request failed";
      setSubmitState("error");
      setStatusMessage(message);
    }
  }

  const input = "w-full rounded-md border border-white/12 bg-ink/70 px-3 py-3 text-sm text-white placeholder:text-muted outline-none transition focus:border-accent/70";
  const label = "grid gap-1.5 text-sm font-medium text-mist";
  const error = "text-xs text-red-200";
  const buttonCopy = isSubmitting ? "Sending…" : "Send message";
  const ButtonIcon = isSubmitting ? Loader2 : Send;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass-card grid gap-4 rounded-lg p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className={label}>
          <label htmlFor={`${formId}-name`}>Name</label>
          <input id={`${formId}-name`} className={input} autoComplete="name" maxLength={80} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${formId}-name-error` : undefined} {...register("name")} />
          {errors.name && <span id={`${formId}-name-error`} className={error}>{errors.name.message}</span>}
        </div>
        <div className={label}>
          <label htmlFor={`${formId}-email`}>Email</label>
          <input id={`${formId}-email`} className={input} type="email" autoComplete="email" maxLength={254} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${formId}-email-error` : undefined} {...register("email")} />
          {errors.email && <span id={`${formId}-email-error`} className={error}>{errors.email.message}</span>}
        </div>
      </div>
      <label className={label}>
        What are you reaching out about?
        <select className={input} {...register("purpose")}>
          <option value="job">Job / hiring</option>
          <option value="freelance">Freelance project</option>
          <option value="general">General inquiry</option>
        </select>
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>Company (optional)<input className={input} autoComplete="organization" maxLength={120} {...register("company")} /></label>
        <label className={label}>Budget (optional)<input className={input} maxLength={80} {...register("budget")} /></label>
      </div>
      <div className={label}>
        <label htmlFor={`${formId}-message`}>Message</label>
        <textarea id={`${formId}-message`} className={`${input} min-h-36`} maxLength={2000} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${formId}-message-error` : undefined} {...register("message")} />
        {errors.message && <span id={`${formId}-message-error`} className={error}>{errors.message.message}</span>}
      </div>
      <input className="hidden" tabIndex={-1} autoComplete="off" {...register("website")} />
      {statusMessage ? (
        <p className={`flex items-start gap-2 rounded-md border px-3 py-2 text-sm ${submitState === "error" ? "border-red-300/25 bg-red-400/10 text-red-100" : "border-accent/25 bg-accent/10 text-mist"}`} role={submitState === "error" ? "alert" : "status"}>
          {submitState === "error" ? <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />}
          {statusMessage}
        </p>
      ) : null}
      <button disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 font-semibold text-ink transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60">
        <ButtonIcon className={`h-4 w-4 ${isSubmitting ? "animate-spin" : ""}`} />
        {buttonCopy}
      </button>
    </form>
  );
}
