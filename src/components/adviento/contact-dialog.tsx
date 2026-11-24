"use client";

import { useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { X } from "lucide-react";
import { CONTACT } from "./content";

type Status = "idle" | "sending" | "success" | "error";

const LABEL = "mb-1.5 block text-[15px] font-semibold";
const FIELD =
  "w-full bg-parchment px-4 py-3 text-base text-sepia outline-none placeholder:text-sepia/50 focus-visible:outline-[3px] focus-visible:outline-offset-0 focus-visible:outline-burgundy";

/** Text link that opens the "¿Otra pregunta?" form in a pop-up. */
export function ContactDialog({ label }: { label: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  function open() {
    // A new visit to the form starts clean after a sent message.
    if (status === "success") setStatus("idle");
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  // A click on the backdrop lands on the <dialog> element itself.
  function onBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) close();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch("/api/adviento-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="text-left text-[17px] font-semibold underline decoration-2 underline-offset-4 transition-colors duration-300 hover:text-burgundy"
      >
        {label}
      </button>

      <dialog
        ref={dialogRef}
        onClick={onBackdropClick}
        aria-labelledby="adviento-contact-title"
        className="lum-dialog m-auto max-h-[92svh] w-[min(92vw,540px)] overflow-y-auto bg-vellum p-6 text-sepia sm:p-10"
      >
        <div className="flex items-start justify-between gap-6">
          <h2
            id="adviento-contact-title"
            className="font-display text-[1.75rem] font-black uppercase leading-none tracking-tight text-burgundy sm:text-4xl"
          >
            {CONTACT.title}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={CONTACT.close}
            className="-mr-2 -mt-2 flex h-11 w-11 flex-none items-center justify-center transition-colors duration-300 hover:text-burgundy"
          >
            <X className="h-6 w-6" strokeWidth={2.5} />
          </button>
        </div>

        {status === "success" ? (
          <div role="status" className="mt-6">
            <p className="font-display text-2xl font-extrabold tracking-tight">
              {CONTACT.successTitle}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed">{CONTACT.successBody}</p>
            <button
              type="button"
              onClick={close}
              className="mt-8 inline-flex h-14 w-full items-center justify-center bg-burgundy px-7 font-display text-base font-extrabold uppercase tracking-wide text-vellum transition-colors duration-300 hover:bg-sepia active:scale-[0.98]"
            >
              {CONTACT.close}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-4">
            <p className="text-[17px] leading-relaxed">{CONTACT.body}</p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="adviento-contact-name" className={LABEL}>
                  {CONTACT.name}
                </label>
                <input
                  id="adviento-contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  autoFocus
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="adviento-contact-email" className={LABEL}>
                  {CONTACT.email}
                </label>
                <input
                  id="adviento-contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="adviento-contact-message" className={LABEL}>
                  {CONTACT.message}
                </label>
                <textarea
                  id="adviento-contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2000}
                  className={FIELD}
                />
              </div>
              {/* Hidden from people; a filled value marks the message as spam. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="adviento-contact-website">Web</label>
                <input
                  id="adviento-contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex h-14 w-full items-center justify-center bg-burgundy px-7 font-display text-base font-extrabold uppercase tracking-wide text-vellum transition-colors duration-300 hover:bg-sepia active:scale-[0.98] disabled:opacity-60"
            >
              {status === "sending" ? CONTACT.sending : CONTACT.submit}
            </button>

            {status === "error" && (
              <p role="alert" className="mt-4 text-[15px] font-medium leading-relaxed text-burgundy">
                {CONTACT.error}
              </p>
            )}
          </form>
        )}
      </dialog>
    </>
  );
}
