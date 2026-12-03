import { siteConfig } from "@/data/site";
import { sendContactEmail } from "@/lib/contact/resend";
import {
  contactPayloadSchema,
  type ContactApiResponse,
  type ContactFieldErrors,
} from "@/lib/contact/schema";
import {
  createRateLimiter,
  hashClientIdentifier,
  verifyFormToken,
} from "@/lib/contact/security";

const checkRateLimit = createRateLimiter({
  maxRequests: 5,
  windowMs: 15 * 60 * 1000,
});

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "local";
}

function logEvent(event: string, fields: Record<string, unknown>) {
  console.log(
    JSON.stringify({
      event,
      timestamp: new Date().toISOString(),
      ...fields,
    }),
  );
}

export async function POST(request: Request): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      {
        ok: false,
        message: "Unsupported request format.",
      } satisfies ContactApiResponse,
      { status: 415 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        message: "Invalid request payload.",
      } satisfies ContactApiResponse,
      { status: 400 },
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        (key === "name" || key === "email" || key === "message") &&
        !fieldErrors[key]
      ) {
        fieldErrors[key] = issue.message;
      }
    }
    return Response.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      } satisfies ContactApiResponse,
      { status: 400 },
    );
  }

  const { name, email, message, website, formToken } = parsed.data;
  const clientHash = await hashClientIdentifier(getClientIp(request));

  // Silent discard for honeypot spam bots
  if (website.trim().length > 0) {
    logEvent("contact.honeypot_triggered", { clientHash });
    return Response.json(
      {
        ok: true,
        message: "Thanks for reaching out! Your message has been received.",
      } satisfies ContactApiResponse,
      { status: 200 },
    );
  }

  // Verify signed dwell-time token
  const tokenCheck = await verifyFormToken(formToken);
  if (!tokenCheck.valid) {
    logEvent("contact.token_rejected", {
      clientHash,
      reason: tokenCheck.reason,
    });
    const statusMessage =
      tokenCheck.reason === "too-fast"
        ? "Please take a moment before submitting the form."
        : "Your form session expired. Please refresh the page and try again.";
    return Response.json(
      {
        ok: false,
        message: statusMessage,
      } satisfies ContactApiResponse,
      { status: 400 },
    );
  }

  // Per-isolate sliding window rate limit
  const rateDecision = checkRateLimit(clientHash);
  if (!rateDecision.allowed) {
    logEvent("contact.rate_limited", {
      clientHash,
      retryAfterSeconds: rateDecision.retryAfterSeconds,
    });
    return Response.json(
      {
        ok: false,
        message:
          "Too many messages sent recently. Please wait a few minutes or email me directly.",
      } satisfies ContactApiResponse,
      {
        status: 429,
        headers: {
          "Retry-After": String(rateDecision.retryAfterSeconds),
        },
      },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    logEvent("contact.resend_not_configured", { clientHash });
    return Response.json(
      {
        ok: false,
        message: `Email delivery is not configured yet. You can reach me directly at ${siteConfig.links.email}.`,
      } satisfies ContactApiResponse,
      { status: 503 },
    );
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.links.email;

  try {
    const result = await sendContactEmail({
      apiKey,
      from: fromEmail,
      to: toEmail,
      senderName: name,
      senderEmail: email,
      message,
    });

    if (!result.ok) {
      logEvent("contact.resend_failed", {
        clientHash,
        status: result.status,
      });
      return Response.json(
        {
          ok: false,
          message: `Message could not be delivered right now. Please email ${siteConfig.links.email} directly.`,
        } satisfies ContactApiResponse,
        { status: 502 },
      );
    }

    logEvent("contact.sent", {
      clientHash,
      resendId: result.id ?? null,
    });

    return Response.json(
      {
        ok: true,
        message: "Thanks for reaching out! Your message has been sent.",
      } satisfies ContactApiResponse,
      { status: 200 },
    );
  } catch (err) {
    logEvent("contact.unexpected_error", {
      clientHash,
      errorName: err instanceof Error ? err.name : "UnknownError",
    });
    return Response.json(
      {
        ok: false,
        message: `Something went wrong while sending. Please email ${siteConfig.links.email} directly.`,
      } satisfies ContactApiResponse,
      { status: 500 },
    );
  }
}
