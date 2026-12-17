import { z } from "zod";
import { recipient, reasons } from "@/lib/enquiries";

const line = z
  .string()
  .trim()
  .max(150)
  .regex(/^[^\r\n]*$/);
const enquiry = z.object({
  name: line.min(1),
  org: line,
  email: z.email().max(254),
  type: line.refine((value) => Object.hasOwn(reasons, value)),
  subject: line,
  message: z.string().trim().min(1).max(4000),
  website: z.literal(""),
});

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.TBPI_CONTACT_FROM;
  if (!key || !from)
    return Response.json(
      { error: "Email delivery unavailable" },
      { status: 503 },
    );
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 30000
  )
    return new Response(null, { status: 400 });
  const parsed = enquiry.safeParse(await req.json().catch(() => null));
  if (!parsed.success)
    return Response.json({ error: "Invalid enquiry" }, { status: 400 });
  const { name, email, org, message, type, subject } = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from,
        to: [recipient(type)],
        reply_to: email,
        subject: "TBPI — " + reasons[type],
        text: [name, org, email, subject, "", message].join("\n"),
      }),
    });
    if (res.ok && (await res.json()).id)
      return Response.json({ success: true });
  } catch {
    /* The form retains the draft and provides an email alternative. */
  }
  return Response.json(
    { error: "Delivery could not be confirmed" },
    { status: 502 },
  );
}
