"use client";

import { useState } from "react";

const TITLE_OPTIONS = ["", "Mr", "Mrs", "Ms", "Miss", "Mx", "Dr", "Other"];
const RELATIONSHIP_OPTIONS = [
  "Self",
  "Parent/Guardian",
  "Agent/Manager",
  "Photographer",
  "Other",
] as const;

function ChevronDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none shrink-0"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

type FormErrors = Record<string, string>;
type FormStatus = "idle" | "loading" | "success" | "error";

const inputBase =
  "w-full min-w-0 px-0 py-4 text-base bg-transparent border-0 border-b border-neutral-900 outline-none transition-colors duration-300 hover:border-neutral-700 focus:border-black focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed";
const inputError = "border-red-500 focus:border-red-500 hover:border-red-500";
const selectBase =
  "w-full min-w-0 px-0 py-4 pr-8 text-base bg-transparent border-0 border-b border-neutral-900 outline-none transition-colors duration-300 hover:border-neutral-700 focus:border-black focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed appearance-none cursor-pointer";
const selectError = "border-red-500 focus:border-red-500 hover:border-red-500";
const labelBase =
  "block text-xs font-medium tracking-[0.15em] text-black mb-3 uppercase";

export function LeadForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [title, setTitle] = useState("");
  const [relationship, setRelationship] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [instagram, setInstagram] = useState("");
  const [telegram, setTelegram] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus("loading");

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        title: title.trim(),
        relationship: relationship || undefined,
        email: email.trim(),
        phone: phone.trim(),
        tiktok: tiktok.trim(),
        instagram: instagram.trim(),
        telegram: telegram.trim(),
        consent,
        honeypot,
      }),
    });

    const data = (await res.json()) as { ok?: boolean; errors?: FormErrors } | unknown;

    if (!res.ok) {
      const err = data as { errors?: FormErrors };
      setErrors(err.errors ?? { _form: "An error occurred. Please try again later." });
      setStatus("error");
      return;
    }

    const ok = (data as { ok?: boolean }).ok;
    if (ok) {
      setStatus("success");
      setFirstName("");
      setLastName("");
      setTitle("");
      setRelationship("");
      setEmail("");
      setPhone("");
      setTiktok("");
      setInstagram("");
      setTelegram("");
      setConsent(false);
      setHoneypot("");
    } else {
      const err = data as { errors?: FormErrors };
      setErrors(err.errors ?? { _form: "An error occurred." });
      setStatus("error");
    }
  };

  const field = (hasError: boolean) =>
    hasError ? `${inputBase} ${inputError}` : inputBase;
  const selectField = (hasError: boolean) =>
    hasError ? `${selectBase} ${selectError}` : selectBase;

  if (status === "success") {
    return (
      <div className="py-16 text-center animate-fade-in">
        <p className="text-2xl font-semibold text-black">Application submitted</p>
        <p className="mt-3 text-base font-light text-neutral-600">
          We will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in">
      {errors._form && (
        <p className="text-sm text-red-600 font-medium mb-8">{errors._form}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
        {/* Row 1: FIRST NAME | LAST NAME */}
        <div>
          <label htmlFor="firstName" className={labelBase}>
            First name
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={field(!!errors.firstName)}
            disabled={status === "loading"}
            autoComplete="given-name"
          />
          {errors.firstName && (
            <p className="mt-2 text-sm text-red-600">{errors.firstName}</p>
          )}
        </div>
        <div>
          <label htmlFor="lastName" className={labelBase}>
            Last name
          </label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={field(!!errors.lastName)}
            disabled={status === "loading"}
            autoComplete="family-name"
          />
          {errors.lastName && (
            <p className="mt-2 text-sm text-red-600">{errors.lastName}</p>
          )}
        </div>

        {/* Row 2: TITLE (select) | RELATIONSHIP (select) */}
        <div className="relative">
          <label htmlFor="title" className={labelBase}>
            Title{" "}
            <span className="font-normal tracking-normal normal-case text-neutral-400">
              (optional)
            </span>
          </label>
          <select
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={selectField(!!errors.title)}
            disabled={status === "loading"}
          >
            <option value="">Select</option>
            {TITLE_OPTIONS.filter(Boolean).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="absolute right-0 bottom-4 text-neutral-500">
            <ChevronDown />
          </span>
          {errors.title && (
            <p className="mt-2 text-sm text-red-600">{errors.title}</p>
          )}
        </div>
        <div className="relative">
          <label htmlFor="relationship" className={labelBase}>
            Relationship
          </label>
          <select
            id="relationship"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className={selectField(!!errors.relationship)}
            disabled={status === "loading"}
          >
            <option value="">Select</option>
            {RELATIONSHIP_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="absolute right-0 bottom-4 text-neutral-500">
            <ChevronDown />
          </span>
          {errors.relationship && (
            <p className="mt-2 text-sm text-red-600">{errors.relationship}</p>
          )}
        </div>

        {/* Row 3: EMAIL | PHONE NUMBER */}
        <div>
          <label htmlFor="email" className={labelBase}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field(!!errors.email)}
            disabled={status === "loading"}
            autoComplete="email"
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={field(!!errors.phone)}
            disabled={status === "loading"}
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Row 4: TIKTOK USERNAME (full width) */}
        <div className="lg:col-span-2">
          <label htmlFor="tiktok" className={labelBase}>
            TikTok username
          </label>
          <input
            id="tiktok"
            type="text"
            value={tiktok}
            onChange={(e) => setTiktok(e.target.value)}
            className={field(!!errors.tiktok)}
            disabled={status === "loading"}
            autoComplete="off"
          />
          {errors.tiktok && (
            <p className="mt-2 text-sm text-red-600">{errors.tiktok}</p>
          )}
        </div>

        {/* Row 5: INSTAGRAM USERNAME (full width) */}
        <div className="lg:col-span-2">
          <label htmlFor="instagram" className={labelBase}>
            Instagram username
          </label>
          <input
            id="instagram"
            type="text"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            className={field(!!errors.instagram)}
            disabled={status === "loading"}
            autoComplete="off"
          />
          {errors.instagram && (
            <p className="mt-2 text-sm text-red-600">{errors.instagram}</p>
          )}
        </div>

        {/* Row 6: TELEGRAM USERNAME (full width) */}
        <div className="lg:col-span-2">
          <label htmlFor="telegram" className={labelBase}>
            Telegram username
          </label>
          <input
            id="telegram"
            type="text"
            value={telegram}
            onChange={(e) => setTelegram(e.target.value)}
            className={field(!!errors.telegram)}
            disabled={status === "loading"}
            autoComplete="off"
          />
          {errors.telegram && (
            <p className="mt-2 text-sm text-red-600">{errors.telegram}</p>
          )}
        </div>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="honeypot">Leave blank</label>
        <input
          id="honeypot"
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
        />
      </div>

      <div className="mt-12 pt-4">
        <label className="flex items-start gap-4 cursor-pointer group">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            disabled={status === "loading"}
            className="mt-0.5 w-4 h-4 rounded-sm border-neutral-400 text-black focus:ring-black focus:ring-offset-0 transition-colors duration-300"
          />
          <span className="text-sm font-light text-neutral-600 group-hover:text-neutral-800 transition-colors duration-300">
            I agree to the processing of my personal data in accordance with the{" "}
            <a
              href="/privacy"
              className="underline underline-offset-4 hover:text-black transition-colors duration-300"
            >
              privacy policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="mt-2 text-sm text-red-600">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-12 w-full py-5 px-6 bg-black text-white text-base font-medium tracking-tight hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
      >
        {status === "loading" ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
