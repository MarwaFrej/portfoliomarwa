"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const isSubmitting = status.state === "sending";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "" });

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json?.ok) {
        setStatus({
          state: "error",
          message: json?.error || "Une erreur est survenue. Réessayez.",
        });
        return;
      }

      form.reset();
      setStatus({ state: "success", message: "Message envoyé. Merci !" });
    } catch {
      setStatus({
        state: "error",
        message: "Une erreur est survenue. Vérifiez votre connexion.",
      });
    }
  };
  return (
    <section
      id="contact"
      className="h-screen py-24 px-6 max-w-8xl mx-auto scroll-mt-24 font-serif"
    >
      <header className="text-center">
        <h2 className="text-4xl font-extrabold tracking-widest">Contact</h2>
        <div className="mx-auto mt-4 h-1 w-10 rounded bg-lime-900" />
        <p className="mt-3 italic text-zinc-800 dark:text-gray-400 text-2xl">N’hésitez pas à me contacter.</p>
      </header>

      <form className="mx-auto mt-14 max-w-5xl" onSubmit={handleSubmit}>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-7">
            <label className="block">
              <div className="mb-2 flex items-center gap-2 text-2xl font-bold">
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
                className="w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-2xl text-zinc-900 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
              />
            </label>

            <label className="block">
              <div className="mb-2 flex items-center gap-2 text-2xl font-bold">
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
                className="w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-2xl shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
              />
            </label>
          </div>

          <label className="block">
            <div className="mb-2 flex items-center gap-2 text-2xl font-bold">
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
              className="w-full resize-none rounded-md border border-zinc-200 bg-white px-4 py-3 text-2xl text-zinc-900 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-lime-900 focus:ring-4 focus:ring-lime-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:ring-lime-900/10"
            />
          </label>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-lime-900 px-10 py-3 text-2xl font-bold text-white shadow-sm transition hover:bg-lime-900 focus:outline-none focus:ring-4 focus:ring-lime-900 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-lime-900/20"
         >
            {isSubmitting ? "ENVOI..." : "ENVOYER"}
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
