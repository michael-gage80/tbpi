"use client";
import { useState } from "react";
import { reasons, recipient } from "@/lib/enquiries";

export function Enquiry({
  send,
  initial,
  subject,
}: {
  send: boolean;
  initial: string;
  subject: string;
}) {
  const [type, setType] = useState(initial);
  const [status, setStatus] = useState<
    "idle" | "pending" | "accepted" | "draft" | "failure"
  >("idle");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const pending = status === "pending";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    const text = [
      fields.name,
      fields.org,
      fields.email,
      fields.subject,
      "",
      fields.message,
    ].join("\n");
    setDraft(text);
    if (!send) {
      setStatus("draft");
      return;
    }
    setStatus("pending");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (result.ok && (await result.json()).success) {
        setStatus("accepted");
        return;
      }
    } catch {
      /* Offer the draft below. */
    }
    setStatus("failure");
  }
  if (status === "accepted")
    return (
      <p role="status">
        Thank you. Your enquiry has been accepted for delivery to{" "}
        {recipient(type)}.
      </p>
    );
  return (
    <form
      className="ed-form"
      onSubmit={submit}
      onChange={() => {
        setCopied(false);
        setStatus("idle");
      }}
    >
      <fieldset className="grid min-w-0 gap-5" disabled={pending}>
        <label>
          Enquiry type
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            name="type"
          >
            {Object.entries(reasons).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Full name
          <input
            required
            name="name"
            autoComplete="name"
            maxLength={150}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            required
            name="email"
            autoComplete="email"
            maxLength={254}
          />
        </label>
        <label>
          Organisation (optional)
          <input name="org" autoComplete="organization" maxLength={150} />
        </label>
        <label>
          Subject (optional)
          <input name="subject" defaultValue={subject} maxLength={150} />
        </label>
        <input
          name="website"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
        />
        <label>
          Message
          <textarea required name="message" rows={5} maxLength={4000} />
        </label>
      </fieldset>
      <p>
        {send
          ? "We’ll use your details to respond to this enquiry."
          : "Prepare a draft here, then send it from your email app."}{" "}
        <a className="ed-bare" href="/privacy">
          Privacy policy
        </a>
      </p>
      <button className="ed-action" disabled={pending}>
        {pending ? "Sending…" : send ? "Send enquiry" : "Prepare email"}
      </button>
      {(status === "failure" || status === "draft") && (
        <div className="ed-rule" role="status">
          <p>
            {status === "failure"
              ? "We couldn’t confirm delivery. You can send the draft yourself."
              : "Your draft is ready. Nothing has been sent yet."}{" "}
            Open your email app or copy the text and send it to{" "}
            <strong>{recipient(type)}</strong>.
          </p>
          <div className="ed-actions my-4">
            <a
              className="ed-link"
              href={`mailto:${recipient(type)}?subject=${encodeURIComponent(reasons[type])}&body=${encodeURIComponent(draft)}`}
            >
              Open email app
            </a>
            <button
              type="button"
              className="ed-copy"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft);
                  setCopied(true);
                } catch {
                  document
                    .querySelector<HTMLTextAreaElement>("#draft")
                    ?.select();
                }
              }}
            >
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
          <textarea
            readOnly
            id="draft"
            aria-label="Email draft"
            rows={6}
            value={draft}
          />
        </div>
      )}
    </form>
  );
}
