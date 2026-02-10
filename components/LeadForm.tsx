"use client";

import { useState } from "react";

type FormErrors = Record<string, string>;
type FormStatus = "idle" | "loading" | "success" | "error";

export function LeadForm() {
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

  if (status === "success") {
    return (
      <div className="max-w-md mx-auto p-8 text-center animate-fade-in">
        <p className="text-xl text-stone-700 font-medium">
          Application submitted
        </p>
        <p className="mt-2 text-stone-500">
          We will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto space-y-6 animate-fade-in"
    >
      {errors._form && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded">
          {errors._form}
        </p>
      )}

      <div>
        <label htmlFor="tiktok" className="block text-sm font-medium text-stone-700 mb-1">
          TikTok username
        </label>
        <input
          id="tiktok"
          type="text"
          value={tiktok}
          onChange={(e) => setTiktok(e.target.value)}
          className="w-full px-4 py-3 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition"
          disabled={status === "loading"}
          autoComplete="off"
        />
        {errors.tiktok && <p className="mt-1 text-sm text-red-600">{errors.tiktok}</p>}
      </div>

      <div>
        <label htmlFor="instagram" className="block text-sm font-medium text-stone-700 mb-1">
          Instagram username
        </label>
        <input
          id="instagram"
          type="text"
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          className="w-full px-4 py-3 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition"
          disabled={status === "loading"}
          autoComplete="off"
        />
        {errors.instagram && <p className="mt-1 text-sm text-red-600">{errors.instagram}</p>}
      </div>

      <div>
        <label htmlFor="telegram" className="block text-sm font-medium text-stone-700 mb-1">
          Telegram username
        </label>
        <input
          id="telegram"
          type="text"
          value={telegram}
          onChange={(e) => setTelegram(e.target.value)}
          className="w-full px-4 py-3 border border-stone-300 rounded focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition"
          disabled={status === "loading"}
          autoComplete="off"
        />
        {errors.telegram && <p className="mt-1 text-sm text-red-600">{errors.telegram}</p>}
      </div>

      <div
        className="absolute -left-[9999px]"
        aria-hidden
      >
        <label htmlFor="honeypot">Leave blank</label>
        <input
          id="honeypot"
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            disabled={status === "loading"}
            className="mt-1 w-4 h-4 rounded border-stone-300 text-stone-600 focus:ring-stone-400"
          />
          <span className="text-sm text-stone-600">
            I agree to the processing of my personal data in accordance with the{" "}
            <a href="/privacy" className="underline hover:text-stone-800">
              privacy policy
            </a>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-sm text-red-600">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-4 px-6 bg-stone-900 text-white font-medium rounded hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {status === "loading" ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
