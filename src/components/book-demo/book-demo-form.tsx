"use client";

import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DEMO_INDUSTRY_VALUES,
  DEMO_MAX_PRODUCT_SELECTIONS,
  DEMO_TIME_SLOTS,
  getTorontoDateString,
} from "@/lib/demo-booking-config";
import { PAGE_FADE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ProductOption = {
  label: string;
  value: string;
};

type SubmissionState = "idle" | "submitting" | "success" | "error";

const PERSONAL_FIELD_NAMES = ["firstName", "lastName", "email", "phone"] as const;

const INDUSTRY_TRANSLATION_KEYS = {
  "Food & Beverage": "foodBeverage",
  "Entertainment and Sports": "entertainmentSports",
  Retail: "retail",
  Hospitality: "hospitality",
  "Real Estate & Property Services": "realEstatePropertyServices",
  "Industrial Facility": "industrialFacility",
  "Warehouse/Logistics": "warehouseLogistics",
  Education: "education",
  "Public Service": "publicService",
  "Transportation and Related Service": "transportationRelatedService",
  Other: "other",
} as const satisfies Record<(typeof DEMO_INDUSTRY_VALUES)[number], string>;

const fieldClassName =
  "h-12 w-full rounded-lg border bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:ring-3 focus:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50";

const textareaClassName = cn(fieldClassName, "h-auto min-h-32 py-3");

function FieldLabel({ children, htmlFor, required = false }: {
  children: ReactNode;
  htmlFor: string;
  required?: boolean;
}) {
  return (
    <label className="text-sm font-medium" htmlFor={htmlFor}>
      {children}
      {required ? <span aria-hidden="true" className="ml-1 text-destructive">*</span> : null}
    </label>
  );
}

export function BookDemoForm({ products }: { products: ProductOption[] }) {
  const t = useTranslations("BookDemo");
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [minimumDate, setMinimumDate] = useState<string>();
  const shouldReduceMotion = useReducedMotion();

  function continueToBusinessDetails() {
    const form = formRef.current;
    if (!form) return;

    for (const fieldName of PERSONAL_FIELD_NAMES) {
      const field = form.elements.namedItem(fieldName);
      if (field instanceof HTMLInputElement && !field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }

    setSubmissionState("idle");
    setMinimumDate(getTorontoDateString());
    setStep(2);
  }

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const productInterest = selectedProducts.flatMap((selectedValue) => {
      const product = products.find(({ value }) => value === selectedValue);
      return product ? [product.label] : [];
    });
    const payload = {
      firstName: String(formData.get("firstName") ?? ""),
      lastName: String(formData.get("lastName") ?? ""),
      company: String(formData.get("company") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      productInterest,
      provinceState: String(formData.get("provinceState") ?? ""),
      industry: String(formData.get("industry") ?? ""),
      city: String(formData.get("city") ?? ""),
      postalCode: String(formData.get("postalCode") ?? ""),
      primaryUseCase: String(formData.get("primaryUseCase") ?? ""),
      preferredDate: String(formData.get("preferredDate") ?? ""),
      preferredTime: String(formData.get("preferredTime") ?? ""),
      message: String(formData.get("message") ?? ""),
      marketingConsent: formData.get("marketingConsent") === "on",
      website: String(formData.get("website") ?? ""),
    };

    setSubmissionState("submitting");

    try {
      const response = await fetch("/api/demo-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Demo booking request failed.");

      form.reset();
      setSelectedProducts([]);
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    }
  }

  function resetForm() {
    formRef.current?.reset();
    setSelectedProducts([]);
    setStep(1);
    setSubmissionState("idle");
  }

  if (submissionState === "success") {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center text-center" role="status">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
          <CheckCircle2 aria-hidden="true" className="size-8" />
        </span>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight">{t("success.title")}</h2>
        <p className="mt-4 max-w-lg leading-7 text-muted-foreground">{t("success.description")}</p>
        <Button className="mt-8" size="lg" variant="outline" onClick={resetForm}>
          {t("success.another")}
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submitBooking} noValidate={false}>
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">{t("form.eyebrow")}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("form.title")}
            </h2>
          </div>
          <span className="text-sm text-muted-foreground">
            {t("form.stepCount", { current: step })}
          </span>
        </div>

        <ol className="mt-6 grid grid-cols-2 gap-2" aria-label={t("form.progressLabel")}>
          {[1, 2].map((item) => {
            const isComplete = item < step;
            const isCurrent = item === step;
            return (
              <li
                key={item}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-3 text-sm",
                  isCurrent && "border-primary bg-primary/5",
                  isComplete && "border-brand-200 bg-brand-50 text-brand-800 dark:border-brand-900 dark:bg-brand-950 dark:text-brand-200",
                )}
                aria-current={isCurrent ? "step" : undefined}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border font-semibold",
                    isCurrent && "border-primary bg-primary text-primary-foreground",
                    isComplete && "border-brand-600 bg-brand-600 text-white",
                  )}
                >
                  {isComplete ? <Check aria-hidden="true" className="size-4" /> : item}
                </span>
                <span className="font-medium">{t(`steps.${item === 1 ? "personal" : "business"}`)}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mb-6 text-sm text-muted-foreground">{t("form.requiredNote")}</p>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <motion.fieldset
          className={step === 1 ? "block" : "hidden"}
          aria-hidden={step !== 1}
          initial={false}
          animate={shouldReduceMotion ? undefined : { opacity: step === 1 ? 1 : 0 }}
          transition={PAGE_FADE}
          disabled={submissionState === "submitting"}
        >
            <legend className="sr-only">{t("steps.personal")}</legend>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="firstName" required>{t("fields.firstName")}</FieldLabel>
                <input id="firstName" name="firstName" autoComplete="given-name" maxLength={100} required className={fieldClassName} />
              </div>
              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="lastName" required>{t("fields.lastName")}</FieldLabel>
                <input id="lastName" name="lastName" autoComplete="family-name" maxLength={100} required className={fieldClassName} />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="email" required>{t("fields.email")}</FieldLabel>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder={t("placeholders.email")} className={fieldClassName} />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="phone" required>{t("fields.phone")}</FieldLabel>
                <input id="phone" name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={40} required placeholder={t("placeholders.phone")} className={fieldClassName} />
                <p className="text-sm text-muted-foreground">{t("fields.phoneHelp")}</p>
              </div>
            </div>
            <Button className="mt-8 w-full sm:w-auto sm:float-right" size="lg" type="button" onClick={continueToBusinessDetails}>
              {t("actions.continue")}
              <ArrowRight aria-hidden="true" />
            </Button>
        </motion.fieldset>

        <motion.fieldset
          className={step === 2 ? "block" : "hidden"}
          aria-hidden={step !== 2}
          initial={false}
          animate={shouldReduceMotion ? undefined : { opacity: step === 2 ? 1 : 0 }}
          transition={PAGE_FADE}
          disabled={submissionState === "submitting"}
        >
            <legend className="sr-only">{t("steps.business")}</legend>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="productInterest" required>{t("fields.product")}</FieldLabel>
                <Select
                  items={products}
                  multiple
                  name="productInterest"
                  required
                  value={selectedProducts}
                  onValueChange={(values) => setSelectedProducts(values.slice(0, DEMO_MAX_PRODUCT_SELECTIONS))}
                >
                  <SelectTrigger
                    id="productInterest"
                    aria-describedby="productInterestHelp"
                    className="h-12 w-full px-4 text-base"
                  >
                    <SelectValue placeholder={t("placeholders.product")} />
                  </SelectTrigger>
                  <SelectContent align="start" alignItemWithTrigger={false} className="max-h-80">
                    {products.map((product) => (
                      <SelectItem
                        key={product.value}
                        value={product.value}
                        disabled={
                          selectedProducts.length >= DEMO_MAX_PRODUCT_SELECTIONS
                          && !selectedProducts.includes(product.value)
                        }
                      >
                        {product.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p id="productInterestHelp" className="text-sm text-muted-foreground">
                  {t("fields.productHelp", {
                    count: selectedProducts.length,
                    maximum: DEMO_MAX_PRODUCT_SELECTIONS,
                  })}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="company" required>{t("fields.company")}</FieldLabel>
                <input id="company" name="company" autoComplete="organization" maxLength={200} required className={fieldClassName} />
              </div>

              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="provinceState" required>{t("fields.provinceState")}</FieldLabel>
                <input id="provinceState" name="provinceState" autoComplete="address-level1" maxLength={100} required placeholder={t("placeholders.provinceState")} className={fieldClassName} />
              </div>
              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="industry" required>{t("fields.industry")}</FieldLabel>
                <Select
                  items={DEMO_INDUSTRY_VALUES.map((value) => ({
                    value,
                    label: t(`industries.${INDUSTRY_TRANSLATION_KEYS[value]}`),
                  }))}
                  name="industry"
                  required
                >
                  <SelectTrigger id="industry" className="h-12 w-full px-4 text-base">
                    <SelectValue placeholder={t("placeholders.industry")} />
                  </SelectTrigger>
                  <SelectContent align="start" alignItemWithTrigger={false} className="max-h-80">
                    {DEMO_INDUSTRY_VALUES.map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(`industries.${INDUSTRY_TRANSLATION_KEYS[value]}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="city">{t("fields.city")}</FieldLabel>
                <input id="city" name="city" autoComplete="address-level2" maxLength={150} className={fieldClassName} />
              </div>
              <div className="flex flex-col gap-2">
                <FieldLabel htmlFor="postalCode">{t("fields.postalCode")}</FieldLabel>
                <input id="postalCode" name="postalCode" autoComplete="postal-code" maxLength={20} className={fieldClassName} />
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="primaryUseCase" required>{t("fields.primaryUseCase")}</FieldLabel>
                <textarea id="primaryUseCase" name="primaryUseCase" maxLength={500} required placeholder={t("placeholders.primaryUseCase")} className={textareaClassName} />
                <p className="text-sm text-muted-foreground">{t("fields.primaryUseCaseHelp")}</p>
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="message">{t("fields.message")}</FieldLabel>
                <textarea id="message" name="message" maxLength={2000} className={textareaClassName} />
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <FieldLabel htmlFor="preferredDate" required>{t("fields.date")}</FieldLabel>
                <input id="preferredDate" name="preferredDate" type="date" min={minimumDate} required className={fieldClassName} />
                <p className="text-sm text-muted-foreground">{t("fields.dateHelp")}</p>
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium">
                  {t("fields.timeSlot")}<span aria-hidden="true" className="ml-1 text-destructive">*</span>
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DEMO_TIME_SLOTS.map((slot) => (
                    <label key={slot.value} className="group flex cursor-pointer items-center gap-3 rounded-lg border bg-background p-4 transition-colors hover:border-primary/50 has-checked:border-primary has-checked:bg-primary/5">
                      <input className="size-4 accent-primary" type="radio" name="preferredTime" value={slot.value} required />
                      <Clock3 aria-hidden="true" className="size-5 text-primary" />
                      <span className="font-medium">{t(`timeSlots.${slot.translationKey}`)}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{t("fields.timeSlotHelp")}</p>
              </fieldset>

              <label className="flex items-start gap-3 rounded-lg border bg-muted/50 p-4 sm:col-span-2">
                <input name="marketingConsent" type="checkbox" className="mt-1 size-4 accent-primary" />
                <span className="text-sm leading-6 text-muted-foreground">{t("fields.marketingConsent")}</span>
              </label>
            </div>

            {submissionState === "error" ? (
              <p className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive" role="alert">
                {t("error")}
              </p>
            ) : null}

            <p className="mt-6 text-sm leading-6 text-muted-foreground">{t("form.contactConsent")}</p>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)}>
                <ArrowLeft aria-hidden="true" />
                {t("actions.back")}
              </Button>
              <Button type="submit" size="lg" disabled={submissionState === "submitting"}>
                {submissionState === "submitting" ? (
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                ) : null}
                {submissionState === "submitting" ? t("actions.submitting") : t("actions.submit")}
              </Button>
            </div>
        </motion.fieldset>
      </div>
    </form>
  );
}
