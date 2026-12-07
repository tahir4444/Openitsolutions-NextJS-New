import { dispatchLeadEmails } from "../lib/mailer";
import {
  checkRateLimit,
  getClientIp,
  getCookie,
  getCsrfSecret,
  hasSuspiciousPatterns,
  HONEYPOT_FIELDS,
  isAllowedOrigin,
  isIpBlocked,
  logSecurityEvent,
  type PagesContext,
  sanitizeSingleLine,
  sanitizeText,
  SECURITY_API_HEADERS,
  verifyCsrfToken,
} from "../lib/security";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024;

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...SECURITY_API_HEADERS,
      ...extraHeaders,
    },
  });
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  try {
    const ip = getClientIp(request.headers);

    if (!isAllowedOrigin(request)) {
      logSecurityEvent("forbidden_origin", ip, {
        origin: request.headers.get("origin") || request.headers.get("referer"),
      });
      return jsonResponse({ success: false, error: "Forbidden origin." }, 403);
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse({ success: false, error: "Unsupported Content-Type." }, 415);
    }

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ success: false, error: "Payload too large." }, 413);
    }

    const rawBody = await request.text().catch(() => "");
    if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ success: false, error: "Invalid or oversized payload." }, 400);
    }

    let body: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>;
      }
    } catch {
      body = null;
    }
    if (!body) {
      return jsonResponse({ success: false, error: "Invalid JSON payload." }, 400);
    }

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

    const rate = await checkRateLimit(ip, env);
    if (!rate.allowed) {
      logSecurityEvent("rate_limit_exceeded", ip, { reason: rate.reason });
      return jsonResponse(
        { success: false, error: rate.reason || "Rate limit exceeded." },
        429,
        rate.retryAfterSec ? { "Retry-After": String(rate.retryAfterSec) } : {}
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

    if (body.consent_accepted !== true) {
      return jsonResponse(
        {
          success: false,
          error: "Please accept the Privacy, DPDP & GDPR Policy before submitting.",
        },
        400
      );
    }

    const name = sanitizeSingleLine(body.name);
    const email = sanitizeSingleLine(body.email);
    const phone = sanitizeSingleLine(body.phone);
    const subject = sanitizeSingleLine(body.subject);
    const budget = sanitizeSingleLine(body.budget) || "Not specified";
    const message = sanitizeText(body.message);

    let services: string[] = [];
    if (Array.isArray(body.services)) {
      services = body.services.map(sanitizeSingleLine).filter(Boolean).slice(0, 12);
    } else if (typeof body.service === "string" && sanitizeSingleLine(body.service)) {
      services = [sanitizeSingleLine(body.service)];
    }

    if (!name || !email || !EMAIL_REGEX.test(email)) {
      return jsonResponse(
        { success: false, error: "Please provide a valid name and email address." },
        400
      );
    }
    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      subject.length > 200 ||
      message.length > 5000
    ) {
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
            "Unable to dispatch email right now. Please contact us on WhatsApp (+91-9212142645) or email contact@openitsolutions.in.",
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
          "An unexpected error occurred. Please contact us directly at contact@openitsolutions.in.",
      },
      500
    );
  }
}
