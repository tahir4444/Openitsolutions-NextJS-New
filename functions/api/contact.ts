import { dispatchLeadEmails } from "../lib/mailer";
import {
  checkRateLimit,
  getClientIp,
  getCookie,
  getCsrfSecret,
  hasSuspiciousPatterns,
  HONEYPOT_FIELDS,
  isIpBlocked,
  logSecurityEvent,
  type PagesContext,
  sanitizeText,
  verifyCsrfToken,
} from "../lib/security";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return jsonResponse({ success: false, error: "Invalid JSON payload." }, 400);
    }

    const ip = getClientIp(request.headers);

    if (isIpBlocked(ip, env.BLOCKED_IPS)) {
      logSecurityEvent("blocked_ip_attempt", ip);
      return jsonResponse({ success: false, error: "Access denied." }, 403);
    }

    for (const field of HONEYPOT_FIELDS) {
      if (sanitizeText(body[field])) {
        logSecurityEvent("honeypot_triggered", ip, { field });
        return jsonResponse({
          success: true,
          message: "Thank you for reaching out!",
        });
      }
    }

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return jsonResponse(
        { success: false, error: rate.reason || "Rate limit exceeded." },
        429
      );
    }

    const secret = getCsrfSecret(env, request);
    if (!secret) {
      logSecurityEvent("missing_csrf_secret", ip);
      return jsonResponse(
        {
          success: false,
          error: "Server security configuration error. Please contact us directly.",
        },
        500
      );
    }
    const csrfToken = sanitizeText(body.csrf_token);
    const cookieCsrf = getCookie(request.headers.get("cookie"), "oits_csrf_token");
    const csrfValid = await verifyCsrfToken(csrfToken, secret);

    if (!csrfToken || !csrfValid || (cookieCsrf && cookieCsrf !== csrfToken)) {
      return jsonResponse(
        {
          success: false,
          error: "Invalid or expired security token. Please refresh the page and try again.",
        },
        403
      );
    }

    const name = sanitizeText(body.name);
    const email = sanitizeText(body.email);
    const phone = sanitizeText(body.phone);
    const subject = sanitizeText(body.subject);
    const budget = sanitizeText(body.budget) || "Not specified";
    const message = sanitizeText(body.message);

    let services: string[] = [];
    if (Array.isArray(body.services)) {
      services = body.services.map(sanitizeText).filter(Boolean).slice(0, 12);
    } else if (typeof body.service === "string" && sanitizeText(body.service)) {
      services = [sanitizeText(body.service)];
    }

    if (!name || !email || !EMAIL_REGEX.test(email)) {
      return jsonResponse(
        { success: false, error: "Please provide a valid name and email address." },
        400
      );
    }
    if (name.length > 100 || subject.length > 200 || message.length > 5000) {
      return jsonResponse(
        { success: false, error: "Input exceeds maximum allowed length." },
        400
      );
    }
    if (hasSuspiciousPatterns([name, email, phone, subject, message, ...services])) {
      return jsonResponse({ success: false, error: "Suspicious input detected." }, 400);
    }

    const leadId = `lead_${crypto.randomUUID().slice(0, 12)}`;
    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "long",
      timeStyle: "short",
    });

    const sendResult = await dispatchLeadEmails(
      {
        id: leadId,
        name,
        email,
        phone,
        subject,
        budget,
        services,
        message,
        ip,
        userAgent: request.headers.get("user-agent") || "Unknown",
        timestamp,
      },
      env
    );

    if (!sendResult.success) {
      logSecurityEvent("email_send_failed", ip, { error: sendResult.error });
      return jsonResponse(
        {
          success: false,
          error:
            "Unable to dispatch email right now. Please contact us on WhatsApp (+91-9310046457) or email openitsolutions26@gmail.com.",
        },
        500
      );
    }

    logSecurityEvent("successful_submission", ip, {
      leadId,
      email,
      provider: sendResult.provider,
    });

    return jsonResponse({
      success: true,
      lead_id: leadId,
      provider: sendResult.provider,
      message:
        "Thank you! Your project inquiry has been received. Our solutions architect will contact you within 2 business hours.",
    });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return jsonResponse(
      {
        success: false,
        error:
          "An unexpected error occurred. Please contact us directly at openitsolutions26@gmail.com.",
      },
      500
    );
  }
}
