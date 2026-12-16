"use client";

import { useId, useState } from "react";
import { CheckCircle } from "lucide-react";

interface Props {
  variant: "banner" | "footer";
}

export function NewsletterForm({ variant }: Props) {
  const id = useId();
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const pending = status === "loading";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        return;
      }
      setMessage(
        res.status === 400
          ? "Check your email address and try again."
          : "We couldn’t subscribe you. Please try again later.",
      );
    } catch {
      setMessage("Check your connection and try again.");
    }
    setStatus("error");
  }

  return (
    <div
      className={
        variant === "banner"
          ? "w-full max-w-xl lg:justify-self-end"
          : "w-full md:max-w-md"
      }
    >
      <div role="status">
        {status === "success" && (
          <div className="flex items-center gap-3 text-white">
            <CheckCircle
              aria-hidden="true"
              className="size-5 text-brand-orange shrink-0"
            />
            You’re subscribed. Welcome to Policy Pulse!
          </div>
        )}
      </div>
      {status !== "success" && (
        <form onSubmit={handleSubmit}>
          <label
            htmlFor={id}
            className="block text-sm font-medium text-white mb-2"
          >
            Email address
          </label>
          <div className="flex flex-col min-[480px]:flex-row gap-3">
            <input
              id={id}
              type="email"
              name="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={254}
              placeholder="you@example.com"
              readOnly={pending}
              aria-describedby={message ? id + "-message" : undefined}
              onChange={() => {
                if (message) setMessage("");
              }}
              className="min-w-0 h-12 min-[480px]:flex-1 px-5 bg-white/10 border border-white/50 rounded-full text-white placeholder:text-white/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            />
            <button
              type="submit"
              disabled={pending}
              className="h-12 min-w-36 px-5 rounded-full bg-brand-orange hover:bg-white text-brand-black text-sm font-semibold cursor-pointer transition-colors disabled:cursor-wait disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {pending ? "Subscribing…" : "Subscribe"}
            </button>
          </div>
          <div
            role="alert"
            id={id + "-message"}
            className="text-red-200 text-sm mt-2"
          >
            {message}
          </div>
        </form>
      )}
    </div>
  );
}
