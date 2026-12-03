export interface SendContactEmailParams {
  apiKey: string;
  from: string;
  to: string;
  senderName: string;
  senderEmail: string;
  message: string;
}

export interface SendContactEmailResult {
  ok: boolean;
  id?: string;
  status?: number;
  error?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends a contact message via Resend's REST API using standard Web Fetch
 * so it runs natively on Cloudflare Workers with zero Node SDK overhead.
 */
export async function sendContactEmail(
  params: SendContactEmailParams,
): Promise<SendContactEmailResult> {
  const safeName = escapeHtml(params.senderName);
  const safeEmail = escapeHtml(params.senderEmail);
  const safeMessageHtml = escapeHtml(params.message).replace(/\r?\n/g, "<br />");

  const textBody = [
    `New portfolio contact message from ${params.senderName} <${params.senderEmail}>`,
    "",
    params.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#F4F1EA;color:#0F172A;padding:24px;">
      <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;padding:24px;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0F172A;">
          Portfolio Contact
        </p>
        <h2 style="margin:0 0 16px;font-size:20px;color:#0F172A;">Message from ${safeName}</h2>
        <p style="margin:0 0 16px;font-size:14px;color:#334155;">
          Reply to: <a href="mailto:${safeEmail}" style="color:#0F172A;font-weight:600;">${safeEmail}</a>
        </p>
        <div style="border-top:1px solid #E2E8F0;padding-top:16px;font-size:15px;line-height:1.6;color:#0F172A;">
          ${safeMessageHtml}
        </div>
      </div>
    </div>
  `.trim();

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.senderEmail,
      subject: `Portfolio inquiry from ${params.senderName}`,
      text: textBody,
      html: htmlBody,
    }),
  });

  if (!response.ok) {
    let errorDetail = `Resend API error (${response.status})`;
    try {
      const data = (await response.json()) as { message?: string };
      if (data?.message) {
        errorDetail = data.message;
      }
    } catch {
      // Ignore parse error on non-JSON upstream error body
    }
    return { ok: false, status: response.status, error: errorDetail };
  }

  const data = (await response.json()) as { id?: string };
  return { ok: true, id: data.id, status: response.status };
}
