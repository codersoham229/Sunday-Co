"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { CAFE_CONFIG } from "@/data/cafe";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  date: string;
  preferredTime: string;
  guests: string;
  specialRequests: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const TIME_SLOTS = [
  "8:00 AM",
  "9:30 AM",
  "11:00 AM",
  "12:30 PM",
  "2:00 PM",
  "4:30 PM",
  "6:30 PM",
  "8:00 PM",
];

const GUEST_OPTIONS = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 Guests",
  "6 Guests",
  "8+ Guests",
];

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  email: "",
  date: "",
  preferredTime: TIME_SLOTS[1],
  guests: "2 Guests",
  specialRequests: "",
};

function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const emptySubscribe = () => () => {};

export function ReservationForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const minDate = useSyncExternalStore(
    emptySubscribe,
    getTodayIsoLocal,
    () => ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const effectiveDate = values.date || minDate;

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    const digitsOnly = data.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const dateToValidate = data.date || minDate;
    if (!dateToValidate) {
      nextErrors.date = "Please choose a preferred date.";
    } else if (minDate && dateToValidate < minDate) {
      nextErrors.date = "Please select today or an upcoming date.";
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedValues: FormValues = {
      ...values,
      date: values.date || minDate,
    };
    const validationErrors = validate(normalizedValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(normalizedValues);
    }, 300);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
    setValues(INITIAL_VALUES);
  };

  const buildWhatsAppInquiryHref = (inquiry: FormValues) => {
    const message = [
      `Hi ${CAFE_CONFIG.brandName}, table inquiry:`,
      `Name: ${inquiry.name}`,
      `Guests: ${inquiry.guests}`,
      `Date: ${inquiry.date} at ${inquiry.preferredTime}`,
      inquiry.specialRequests ? `Notes: ${inquiry.specialRequests}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-sandstone bg-cream p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sandstone/40 text-olive">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="inline-block rounded-full bg-terracotta px-3 py-0.5 text-xs font-semibold text-cream">
              Demo Inquiry Received
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-charcoal">
              Thanks, {submittedData.name}.
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Reservations are{" "}
              <strong className="font-semibold text-charcoal">
                not automatically confirmed
              </strong>{" "}
              in this demo without a live booking backend.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl border border-sandstone bg-ivory p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted">Date &amp; Time</dt>
            <dd className="mt-0.5 font-semibold text-charcoal">
              {submittedData.date} &middot; {submittedData.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Party Size</dt>
            <dd className="mt-0.5 font-semibold text-charcoal">
              {submittedData.guests}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Contact</dt>
            <dd className="mt-0.5 font-semibold text-charcoal">
              {submittedData.phone} &middot; {submittedData.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Notes</dt>
            <dd className="mt-0.5 font-semibold text-charcoal">
              {submittedData.specialRequests.trim() || "None"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppInquiryHref(submittedData)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-olive px-5 text-sm font-semibold text-cream transition-colors hover:bg-olive-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
          <a
            href={CAFE_CONFIG.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-sandstone bg-ivory px-5 text-sm font-semibold text-charcoal transition-colors hover:border-olive"
          >
            <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
            Call Café
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-muted hover:text-terracotta"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Table reservation inquiry form"
      className="rounded-2xl border border-sandstone bg-cream p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-2xl font-bold text-charcoal">
          Request a Table
        </h3>
        <span className="rounded-full bg-sandstone/45 px-3 py-1 text-xs font-semibold text-charcoal">
          Inquiry Only
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="res-name"
            className="block text-sm font-semibold text-charcoal"
          >
            Name
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ananya Sharma"
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "res-name-err" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 ${
              errors.name
                ? "border-terracotta focus:ring-terracotta/30"
                : "border-sandstone focus:border-olive focus:ring-olive/20"
            }`}
          />
          {errors.name && (
            <p
              id="res-name-err"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-terracotta-dark"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="res-phone"
            className="block text-sm font-semibold text-charcoal"
          >
            Phone
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 00000"
            value={values.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "res-phone-err" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-terracotta focus:ring-terracotta/30"
                : "border-sandstone focus:border-olive focus:ring-olive/20"
            }`}
          />
          {errors.phone && (
            <p
              id="res-phone-err"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-terracotta-dark"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="res-email"
            className="block text-sm font-semibold text-charcoal"
          >
            Email
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ananya@example.com"
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "res-email-err" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-terracotta focus:ring-terracotta/30"
                : "border-sandstone focus:border-olive focus:ring-olive/20"
            }`}
          />
          {errors.email && (
            <p
              id="res-email-err"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-terracotta-dark"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="res-date"
            className="block text-sm font-semibold text-charcoal"
          >
            Date
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            min={minDate || undefined}
            value={effectiveDate}
            onChange={(e) => handleFieldChange("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "res-date-err" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal focus:outline-none focus:ring-2 ${
              errors.date
                ? "border-terracotta focus:ring-terracotta/30"
                : "border-sandstone focus:border-olive focus:ring-olive/20"
            }`}
          />
          {errors.date && (
            <p
              id="res-date-err"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-terracotta-dark"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="res-time"
            className="block text-sm font-semibold text-charcoal"
          >
            Preferred Time
          </label>
          <select
            id="res-time"
            name="preferredTime"
            value={values.preferredTime}
            onChange={(e) => handleFieldChange("preferredTime", e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-sandstone bg-ivory px-4 py-3 text-sm text-charcoal focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="res-guests"
            className="block text-sm font-semibold text-charcoal"
          >
            Number of Guests
          </label>
          <select
            id="res-guests"
            name="guests"
            value={values.guests}
            onChange={(e) => handleFieldChange("guests", e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-sandstone bg-ivory px-4 py-3 text-sm text-charcoal focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          >
            {GUEST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="res-requests"
            className="block text-sm font-semibold text-charcoal"
          >
            Special Requests{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="res-requests"
            name="specialRequests"
            rows={2}
            placeholder="Courtyard seating, allergies, high chair..."
            value={values.specialRequests}
            onChange={(e) =>
              handleFieldChange("specialRequests", e.target.value)
            }
            className="mt-1.5 w-full rounded-xl border border-sandstone bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Demo inquiry only &mdash; no automatic confirmation.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-olive px-7 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-olive-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Sending..." : "Submit Inquiry"}
        </button>
      </div>
    </form>
  );
}
