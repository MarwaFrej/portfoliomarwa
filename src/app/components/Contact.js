"use client";

import emailjs from "@emailjs/browser";
import { useState } from "react";

function getEmailJsConfig() {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "";
  return { serviceId, templateId, publicKey };
}

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const isSubmitting = status.state === "sending";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const message = typeof data.message === "string" ? data.message.trim() : "";

    if (!name || !email || !message) {
      setStatus({
        state: "error",
        message: "Merci de remplir tous les champs obligatoires.",
      });
      return;
    }

    if (message.length > 10_000) {
      setStatus({
        state: "error",
        message: "Message trop long (max. 10 000 caractères).",
      });
      return;
    }

    const { serviceId, templateId, publicKey } = getEmailJsConfig();
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        state: "error",
        message:
          "Configuration EmailJS manquante (NEXT_PUBLIC_EMAILJS_SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY).",
      });
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        { name, email, message },
        { publicKey }
      );

      form.reset();
      setStatus({ state: "success", message: "Message envoyé. Merci !" });
    } catch (err) {
      console.error("[Contact] EmailJS", err);
      const text =
        err && typeof err === "object" && "text" in err && typeof err.text === "string"
          ? err.text
          : "";
      setStatus({
        state: "error",
        message:
          text || "L’envoi a échoué. Réessayez plus tard ou écrivez-moi directement par mail.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="min-h-dvh py-16 px-4 max-w-6xl mx-auto scroll-mt-24 font-serif sm:py-24 sm:px-6 lg:max-w-7xl"
    >
      <header className="text-center">
        <h2 className="text-3xl font-extrabold tracking-widest sm:text-4xl">Contact</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-lg sm:text-2xl">N’hésitez pas à me contacter.</p>
      </header>

      <form className="mx-auto mt-10 max-w-5xl sm:mt-14" onSubmit={handleSubmit}>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-7">
            <label className="block">
              <div className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl md:text-2xl">
                <span aria-hidden="true" className="text-lime-900">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4.5V21h16v-2.5c0-2.5-3.58-4.5-8-4.5Z" />
                  </svg>
                </span>
                Nom et prénom <span className="text-lime-900">*</span>
              </div>
              <input
                name="name"
                required
                placeholder="Nom et Prénom *"
                className="w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 sm:text-lg md:text-xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
              />
            </label>

            <label className="block">
              <div className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl md:text-2xl">
                <span aria-hidden="true" className="text-lime-900">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2a10 10 0 1 0 6.32 17.75.9.9 0 1 0-1.14-1.39A8.2 8.2 0 1 1 20.2 12v1.8a1.8 1.8 0 0 1-3.6 0V12a4.6 4.6 0 1 0-1.8 3.63 3.58 3.58 0 0 0 6.2-1.83V12A10 10 0 0 0 12 2Zm0 14a2.8 2.8 0 1 1 2.8-2.8A2.8 2.8 0 0 1 12 16Z" />
                  </svg>
                </span>
                Email <span className="text-lime-900">*</span>
              </div>
              <input
                type="email"
                name="email"
                required
                placeholder="Saisissez votre email *"
                className="w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 sm:text-lg md:text-xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
              />
            </label>
          </div>

          <label className="block">
            <div className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl md:text-2xl">
              <span aria-hidden="true" className="text-lime-900">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Zm0 14H5.17L4 17.17V4h16v12Z" />
                </svg>
              </span>
              Message <span className="text-lime-900">*</span>
            </div>
            <textarea
              name="message"
              required
              placeholder="Saisissez votre message *"
              rows={5}
              className="w-full resize-none rounded-md border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 sm:text-lg md:text-xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
            />
          </label>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-lime-900 px-8 py-3 text-lg font-bold text-white shadow-sm transition hover:bg-lime-900 focus:outline-none focus:ring-4 focus:ring-lime-900 disabled:cursor-not-allowed disabled:opacity-60 sm:px-10 sm:text-xl md:text-2xl dark:focus:ring-lime-900/20"
         >
            {isSubmitting ? "ENVOI…" : "ENVOYER"}
          </button>
        </div>

        {status.state !== "idle" ? (
          <p
            role="status"
            className={`mt-6 text-center text-xl ${
              status.state === "success"
                ? "text-lime-900"
                : status.state === "error"
                ? "text-red-600"
                : "text-zinc-700 dark:text-zinc-300"
            }`}
          >
            {status.message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
