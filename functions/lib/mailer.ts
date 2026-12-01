import { type Env, escapeHtml } from "./security";

export interface LeadEmailData {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  budget: string;
  services: string[];
  message: string;
  ip: string;
  userAgent: string;
  timestamp: string;
}

const DEFAULT_RECIPIENTS = [
  "openitsolutions26@gmail.com",
  "tahir4444@gmail.com",
  "ahmedindian7@gmail.com",
  "founder@openitsolutions.in",
];

function getRecipients(env: Env): string[] {
  if (env.ADMIN_EMAILS) {
    const parsed = env.ADMIN_EMAILS.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parsed.length > 0) return Array.from(new Set(parsed));
  }
  if (env.ADMIN_EMAIL) return [env.ADMIN_EMAIL.trim()];
  return DEFAULT_RECIPIENTS;
}

function buildLeadEmailHtml(lead: LeadEmailData): string {
  const name = escapeHtml(lead.name || "Not provided");
  const email = escapeHtml(lead.email);
  const phone = lead.phone ? escapeHtml(lead.phone) : "Not provided";
  const subject = lead.subject ? escapeHtml(lead.subject) : "General Consultation Request";
  const budget = escapeHtml(lead.budget || "Not specified");
  const message = escapeHtml(lead.message || "No additional details provided.").replace(
    /\n/g,
    "<br>"
  );
  const ip = escapeHtml(lead.ip || "Unknown");
  const leadId = escapeHtml(lead.id);
  const dateStr = escapeHtml(lead.timestamp);

  const servicesPills =
    lead.services.length > 0
      ? lead.services
          .map(
            (svc) =>
              `<span style='display:inline-block; padding: 5px 12px; margin: 3px; background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; border-radius: 16px; font-size: 12px; font-weight: 600;'>${escapeHtml(svc)}</span>`
          )
          .join("")
      : `<span style='display:inline-block; padding: 5px 12px; background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; border-radius: 16px; font-size: 12px; font-weight: 500;'>General Software Consultation</span>`;

  const cleanPhone = lead.phone.replace(/[^0-9]/g, "");
  const waButtonSnippet =
    cleanPhone.length > 0
      ? ` &bull; <a href='https://wa.me/${cleanPhone}' style='color: #059669; font-weight: 700; text-decoration: none;'>Open WhatsApp Chat &rarr;</a>`
      : "";
  const whatsappTd =
    cleanPhone.length > 0
      ? `<td style='padding-left: 6px;' width='50%'><a href='https://wa.me/${cleanPhone}' style='display: block; text-align: center; padding: 13px 20px; background: #059669; color: #ffffff; text-decoration: none; font-weight: 700; border-radius: 8px; font-size: 13px;'>Chat on WhatsApp &rarr;</a></td>`
      : `<td style='padding-left: 6px;' width='50%'><a href='https://openitsolutions.in/portfolio' style='display: block; text-align: center; padding: 13px 20px; background: #ffffff; border: 1px solid #cbd5e1; color: #0f172a; text-decoration: none; font-weight: 700; border-radius: 8px; font-size: 13px;'>View Portfolio Hub &rarr;</a></td>`;

  return `<!DOCTYPE html>
<html lang='en'>
<head><meta charset='UTF-8'><meta name='viewport' content='width=device-width, initial-scale=1.0'><title>New Project Inquiry</title></head>
<body style='margin: 0; padding: 28px 12px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a;'>
  <table align='center' border='0' cellpadding='0' cellspacing='0' width='100%' style='max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;'>
    <tr><td style='background: linear-gradient(90deg, #2563eb 0%, #0284c7 100%); height: 5px; line-height: 5px; font-size: 1px;'>&nbsp;</td></tr>
    <tr>
      <td style='padding: 26px 32px; background: #ffffff; border-bottom: 1px solid #f1f5f9;'>
        <table width='100%' border='0' cellpadding='0' cellspacing='0'>
          <tr>
            <td valign='middle'>
              <div style='font-size: 18px; font-weight: 800; color: #0f172a;'>Open IT Solutions</div>
              <div style='font-size: 10px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; margin-top: 3px;'>Internal Lead Dispatch Desk</div>
            </td>
            <td align='right' valign='middle'>
              <span style='display: inline-block; padding: 5px 12px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 11px; font-weight: 700; text-transform: uppercase; border-radius: 20px;'>● New Inquiry</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style='padding: 32px;'>
        <table width='100%' border='0' cellpadding='0' cellspacing='0' style='margin-bottom: 14px;'>
          <tr>
            <td><div style='font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b;'>Prospect Overview &amp; Key Contact</div></td>
            <td align='right'><span style='font-size: 11px; color: #94a3b8; font-weight: 500;'>ID: ${leadId}</span></td>
          </tr>
        </table>
        <table width='100%' cellpadding='11' cellspacing='0' style='background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 24px; font-size: 13.5px; border-collapse: separate;'>
          <tr><td width='30%' style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Subject / Topic:</td><td style='color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;'>${subject}</td></tr>
          <tr><td style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Client Name:</td><td style='color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;'>${name}</td></tr>
          <tr><td style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Email Address:</td><td style='border-bottom: 1px solid #e2e8f0;'><a href='mailto:${email}' style='color: #2563eb; text-decoration: none; font-weight: 600;'>${email}</a></td></tr>
          <tr><td style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Phone / WhatsApp:</td><td style='border-bottom: 1px solid #e2e8f0;'><a href='tel:${phone}' style='color: #0f172a; text-decoration: none; font-weight: 600;'>${phone}</a>${waButtonSnippet}</td></tr>
          <tr><td style='color: #64748b; font-weight: 600;'>Estimated Budget:</td><td style='color: #b45309; font-weight: 700;'>${budget}</td></tr>
        </table>
        <div style='margin-bottom: 24px;'>
          <div style='font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b; margin-bottom: 10px;'>Requested Engineering Practice(s):</div>
          <div>${servicesPills}</div>
        </div>
        <div style='margin-bottom: 28px;'>
          <div style='font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b; margin-bottom: 10px;'>Project Scope &amp; Specifications:</div>
          <div style='background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #2563eb; padding: 18px 20px; border-radius: 8px; color: #1e293b; font-size: 14px; line-height: 1.65;'>${message}</div>
        </div>
        <table width='100%' cellpadding='0' cellspacing='0'>
          <tr>
            <td style='padding-right: 6px;' width='50%'><a href='mailto:${email}?subject=RE: Open IT Solutions - Technical Consultation' style='display: block; text-align: center; padding: 13px 20px; background: #2563eb; color: #ffffff; text-decoration: none; font-weight: 700; border-radius: 8px; font-size: 13px;'>Reply via Email &rarr;</a></td>
            ${whatsappTd}
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style='background: #f8fafc; padding: 20px 32px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; text-align: center; line-height: 1.6;'>
        <div>Received: <strong>${dateStr}</strong> &bull; Origin IP: <code>${ip}</code></div>
        <div style='margin-top: 4px;'><a href='https://openitsolutions.in' style='color: #2563eb; text-decoration: none; font-weight: 600;'>openitsolutions.in</a> &bull; Enterprise Software &amp; Smart POS Systems</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientAutoReplyHtml(lead: LeadEmailData): string {
  const clientName = escapeHtml(lead.name || "Client");
  const clientEmail = escapeHtml(lead.email);
  const formSubject = lead.subject ? escapeHtml(lead.subject) : "Custom Software Consultation";
  const services =
    lead.services.length > 0
      ? lead.services.map(escapeHtml).join(", ")
      : "Software Engineering & Cloud Architecture";
  const budget = escapeHtml(lead.budget || "Custom Project Scope");
  const waSubject = encodeURIComponent(lead.subject || "Custom Software Consultation");
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang='en'>
<head><meta charset='UTF-8'><meta name='viewport' content='width=device-width, initial-scale=1.0'><title>Inquiry Confirmation</title></head>
<body style='margin: 0; padding: 28px 12px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a;'>
  <table align='center' border='0' cellpadding='0' cellspacing='0' width='100%' style='max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;'>
    <tr><td style='background: linear-gradient(90deg, #2563eb 0%, #0284c7 100%); height: 5px; line-height: 5px; font-size: 1px;'>&nbsp;</td></tr>
    <tr>
      <td style='padding: 26px 32px; background: #ffffff; border-bottom: 1px solid #f1f5f9;'>
        <table width='100%' border='0' cellpadding='0' cellspacing='0'>
          <tr>
            <td valign='middle'>
              <div style='font-size: 18px; font-weight: 800; color: #0f172a;'>Open IT Solutions</div>
              <div style='font-size: 10px; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; margin-top: 3px;'>Enterprise Software &bull; Smart POS &bull; E-Commerce</div>
            </td>
            <td align='right' valign='middle'>
              <span style='display: inline-block; padding: 5px 12px; background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; font-size: 11px; font-weight: 700; text-transform: uppercase; border-radius: 20px;'>✓ Inquiry Received</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style='padding: 32px 32px 24px; color: #334155; font-size: 15px; line-height: 1.65;'>
        <p style='margin: 0 0 14px; font-size: 16px; color: #0f172a;'>Dear <strong>${clientName}</strong>,</p>
        <p style='margin: 0 0 20px; color: #334155;'>Thank you for contacting <strong>Open IT Solutions</strong>. We have securely logged your project specifications regarding <strong>${formSubject}</strong>.</p>
        <table width='100%' border='0' cellpadding='0' cellspacing='0' style='background: #eff6ff; border: 1px solid #bfdbfe; border-left: 4px solid #2563eb; border-radius: 10px; margin-bottom: 24px;'>
          <tr>
            <td style='padding: 16px 20px;'>
              <div style='font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #1d4ed8; margin-bottom: 4px;'>Response SLA Commitment</div>
              <div style='font-size: 13.5px; color: #1e293b; line-height: 1.6;'>Our Principal Solutions Architect is currently reviewing your technical requirements and will reach out with preliminary architectural scope and feasibility within <strong>2 business hours</strong>.</div>
            </td>
          </tr>
        </table>
        <table width='100%' border='0' cellpadding='10' cellspacing='0' style='background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 24px; font-size: 13.5px;'>
          <tr><td width='32%' style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Topic / Subject:</td><td style='color: #0f172a; font-weight: 700; border-bottom: 1px solid #e2e8f0;'>${formSubject}</td></tr>
          <tr><td style='color: #64748b; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>Practice Area(s):</td><td style='color: #2563eb; font-weight: 600; border-bottom: 1px solid #e2e8f0;'>${services}</td></tr>
          <tr><td style='color: #64748b; font-weight: 600;'>Budget Tier:</td><td style='color: #b45309; font-weight: 700;'>${budget}</td></tr>
        </table>
        <table width='100%' border='0' cellpadding='0' cellspacing='0' style='margin-bottom: 28px;'>
          <tr>
            <td style='padding-right: 6px;' width='50%'><a href='https://wa.me/919310046457?text=Hello%20Open%20IT%20Solutions,%20I%20submitted%20an%20inquiry%20regarding%20${waSubject}' style='display: block; text-align: center; padding: 12px; background: #059669; border-radius: 8px; color: #ffffff; font-weight: 700; font-size: 13px; text-decoration: none;'>💬 WhatsApp Consultation</a></td>
            <td style='padding-left: 6px;' width='50%'><a href='mailto:openitsolutions26@gmail.com' style='display: block; text-align: center; padding: 12px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; font-weight: 700; font-size: 13px; text-decoration: none;'>✉️ openitsolutions26@gmail.com</a></td>
          </tr>
        </table>
        <div style='border-top: 1px solid #f1f5f9; padding-top: 18px; font-size: 13.5px; color: #64748b;'>
          Warm regards,<br>
          <strong style='color: #0f172a; font-size: 14.5px;'>Solutions Architecture &amp; Engineering Squad</strong><br>
          <span>Open IT Solutions &bull; <a href='https://openitsolutions.in' style='color: #2563eb; text-decoration: none; font-weight: 600;'>openitsolutions.in</a></span>
        </div>
      </td>
    </tr>
    <tr>
      <td style='padding: 20px 32px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; line-height: 1.6;'>
        <div>&copy; ${year} Open IT Solutions. All rights reserved. &bull; +91-9310046457</div>
        <div style='font-size: 11px; color: #94a3b8; margin-top: 4px;'>This message is intended exclusively for ${clientEmail}.</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string[],
  subject: string,
  html: string,
  replyTo?: string
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (res.ok) {
    const json = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: json.id };
  }

  const errText = await res.text().catch(() => "");
  return { ok: false, error: `Resend HTTP ${res.status}: ${errText}` };
}

async function sendViaBrevo(
  apiKey: string,
  fromName: string,
  fromEmail: string,
  to: string[],
  subject: string,
  html: string,
  replyTo?: string
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: fromName, email: fromEmail },
      to: to.map((email) => ({ email })),
      subject,
      htmlContent: html,
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
    }),
  });

  if (res.ok) {
    const json = (await res.json().catch(() => ({}))) as { messageId?: string };
    return { ok: true, id: json.messageId };
  }

  const errText = await res.text().catch(() => "");
  return { ok: false, error: `Brevo HTTP ${res.status}: ${errText}` };
}

export async function dispatchLeadEmails(
  lead: LeadEmailData,
  env: Env
): Promise<{ success: boolean; provider?: string; id?: string; error?: string }> {
  const recipients = getRecipients(env);
  const fromEmail = env.RESEND_FROM_EMAIL || "contact@openitsolutions.in";
  const fromName = env.RESEND_FROM_NAME || "OpenITSolutions.in";
  const fromHeader = `${fromName} <${fromEmail}>`;

  const subject = lead.subject
    ? `${lead.subject} — ${lead.name}`
    : `New Project Inquiry: ${lead.name}${
        lead.services.length > 0 ? ` (${lead.services.join(", ")})` : ""
      }`;

  const adminHtml = buildLeadEmailHtml(lead);
  const clientHtml = buildClientAutoReplyHtml(lead);
  const clientSubject = `Inquiry Received: Open IT Solutions — ${
    lead.subject || "Custom Software Consultation"
  }`;

  if (env.RESEND_API_KEY) {
    const res = await sendViaResend(
      env.RESEND_API_KEY,
      fromHeader,
      recipients,
      subject,
      adminHtml,
      lead.email
    );
    if (res.ok) {
      if (!fromEmail.includes("resend.dev")) {
        await sendViaResend(
          env.RESEND_API_KEY,
          fromHeader,
          [lead.email],
          clientSubject,
          clientHtml
        ).catch(() => {});
      }
      return { success: true, provider: "resend", id: res.id };
    }
    if (!env.BREVO_API_KEY) {
      return { success: false, error: res.error };
    }
  }

  if (env.BREVO_API_KEY) {
    const res = await sendViaBrevo(
      env.BREVO_API_KEY,
      fromName,
      fromEmail,
      recipients,
      subject,
      adminHtml,
      lead.email
    );
    if (res.ok) {
      await sendViaBrevo(
        env.BREVO_API_KEY,
        fromName,
        fromEmail,
        [lead.email],
        clientSubject,
        clientHtml
      ).catch(() => {});
      return { success: true, provider: "brevo", id: res.id };
    }
    return { success: false, error: res.error };
  }

  return {
    success: false,
    error: "No email provider API key configured (RESEND_API_KEY or BREVO_API_KEY).",
  };
}
