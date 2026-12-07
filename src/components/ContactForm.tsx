"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { useToast } from "./ToastProvider";

const SERVICE_CHIPS = [
  { key: "web", label: "Custom Web Dev" },
  { key: "mobile", label: "iOS & Android App" },
  { key: "pos", label: "Point of Sale (POS)" },
  { key: "ecommerce", label: "E-Commerce (Magento / Woo)" },
  { key: "cms", label: "Headless CMS" },
  { key: "cloud", label: "Cloud / DevOps" },
] as const;

export interface ContactPreset {
  platform?: string;
  subject?: string;
  message?: string;
  nonce?: number;
}

interface ContactFormProps {
  variant?: "home" | "compact";
  preset?: ContactPreset | null;
}

export default function ContactForm({
  variant = "home",
  preset = null,
}: ContactFormProps) {
  const { showNotification } = useToast();

  const [csrfToken, setCsrfToken] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (!preset?.platform) return [];
    const mappedKey = preset.platform === "enterprise" ? "cloud" : preset.platform;
    const chip = SERVICE_CHIPS.find((c) => c.key === mappedKey);
    return chip ? [chip.label] : [];
  });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("₹25,000 - ₹75,000");
  const [subject, setSubject] = useState(() => preset?.subject ?? "");
  const [primaryService, setPrimaryService] = useState("POS Systems & Hardware");
  const [message, setMessage] = useState(() => preset?.message ?? "");
  const [honeypotWebsite, setHoneypotWebsite] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    fetch("/api/csrf")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { csrfToken?: string } | null) => {
        if (data?.csrfToken) setCsrfToken(data.csrfToken);
      })
      .catch(() => {
        // CSRF fetch failure will be handled on submit if needed
      });
  }, []);

  const toggleChip = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !email.trim()) {
      const msg = "Please provide your name and email address.";
      if (variant === "home") showNotification(msg, "error");
      else setFeedback({ text: msg, ok: false });
      return;
    }

    if (!consentAccepted) {
      const msg = "Please accept the Privacy, DPDP & GDPR Policy to submit your inquiry.";
      if (variant === "home") showNotification(msg, "error");
      else setFeedback({ text: msg, ok: false });
      return;
    }

    setSubmitting(true);

    const payload =
      variant === "home"
        ? {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            subject: subject.trim(),
            budget,
            services: selectedServices,
            message: message.trim(),
            consent_accepted: consentAccepted,
            website: honeypotWebsite,
            csrf_token: csrfToken,
          }
        : {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            services: [primaryService],
            message: message.trim(),
            consent_accepted: consentAccepted,
            company_tax_id: honeypotWebsite,
            csrf_token: csrfToken,
          };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (res.ok && data?.success) {
        const okMsg =
          data.message ||
          "Thank you! Your project inquiry has been received. Our solutions architect will contact you within 2 business hours.";
        if (variant === "home") {
          showNotification(`🎉 ${okMsg}`, "success");
        } else {
          setFeedback({ text: okMsg, ok: true });
        }
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        setSelectedServices([]);
        setConsentAccepted(false);
      } else {
        const errMsg =
          data?.error ||
          data?.message ||
          `Submission failed. Please call or WhatsApp us at ${SITE_CONFIG.phone}.`;
        if (variant === "home") {
          showNotification(errMsg, "error");
        } else {
          setFeedback({ text: errMsg, ok: false });
        }
      }
    } catch {
      const netErr =
        `Connection error. Please message us on WhatsApp (${SITE_CONFIG.phone}) or email ${SITE_CONFIG.email} directly.`;
      if (variant === "home") {
        showNotification(netErr, "error");
      } else {
        setFeedback({ text: netErr, ok: false });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="company_tax_id"
          value={honeypotWebsite}
          onChange={(e) => setHoneypotWebsite(e.target.value)}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="form-group" style={{ marginBottom: 18 }}>
          <label htmlFor="compact_name" className="form-label">
            Your Name *
          </label>
          <input
            type="text"
            id="compact_name"
            className="form-input"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-row" style={{ marginBottom: 18 }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="compact_email" className="form-label">
              Email Address *
            </label>
            <input
              type="email"
              id="compact_email"
              className="form-input"
              placeholder="e.g. rahul@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="compact_phone" className="form-label">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              id="compact_phone"
              className="form-input"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 18 }}>
          <label htmlFor="compact_service" className="form-label">
            Primary Requirement
          </label>
          <select
            id="compact_service"
            className="form-select"
            style={{ background: "#ffffff", color: "var(--text-primary)" }}
            value={primaryService}
            onChange={(e) => setPrimaryService(e.target.value)}
          >
            <option value="POS Systems & Hardware">
              POS Systems &amp; Hardware Integration
            </option>
            <option value="E-Commerce (Magento 2 / WordPress / Shopify)">
              E-Commerce (Magento 2 / WordPress WooCommerce / Shopify)
            </option>
            <option value="Custom Web Application">
              Custom Web Application Development
            </option>
            <option value="Mobile App (iOS/Android)">
              Mobile App Engineering (iOS / Android)
            </option>
            <option value="Enterprise Cloud & DevOps">
              Enterprise Cloud, DevOps &amp; Security
            </option>
            <option value="Dedicated Engineering Squad">
              Dedicated Engineering Squad / Retainer
            </option>
          </select>
        </div>

        <div className="form-group" style={{ marginBottom: 24 }}>
          <label htmlFor="compact_message" className="form-label">
            Project Details &amp; Requirements *
          </label>
          <textarea
            id="compact_message"
            className="form-textarea"
            rows={4}
            placeholder="Briefly describe your project objectives, timeline, or current technical bottlenecks..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: 18 }}>
          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: "0.82rem",
              lineHeight: 1.5,
              color: "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              required
              style={{ marginTop: 3, width: 16, height: 16, accentColor: "#2563eb", flexShrink: 0 }}
            />
            <span>
              I explicitly consent to Open IT Solutions processing my inquiry data to respond to my
              request, in accordance with the{" "}
              <Link href="/privacy-policy" style={{ color: "var(--accent-blue)", textDecoration: "underline" }}>
                Privacy, DPDP &amp; GDPR Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" style={{ color: "var(--accent-blue)", textDecoration: "underline" }}>
                Terms
              </Link>
              . *
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%" }}
          disabled={submitting}
        >
          <span>
            {submitting
              ? "Submitting Inquiry..."
              : "Submit Inquiry to Architecture Team"}
          </span>{" "}
          &rarr;
        </button>

        {feedback && (
          <div
            style={{
              marginTop: 14,
              fontSize: "0.9rem",
              textAlign: "center",
              color: feedback.ok ? "#10b981" : "#ef4444",
            }}
          >
            {feedback.text}
          </div>
        )}
      </form>
    );
  }

  return (
    <form id="consultationForm" onSubmit={handleSubmit}>
      <input
        type="text"
        name="website"
        value={honeypotWebsite}
        onChange={(e) => setHoneypotWebsite(e.target.value)}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="form-group">
        <label className="form-label">Select Desired Services</label>
        <div className="services-chips">
          {SERVICE_CHIPS.map((chip) => {
            const isSelected = selectedServices.includes(chip.label);
            return (
              <button
                key={chip.key}
                type="button"
                className={`chip-btn${isSelected ? " selected" : ""}`}
                onClick={() => toggleChip(chip.label)}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="clientName">
            Your Full Name *
          </label>
          <input
            type="text"
            id="clientName"
            className="form-input"
            placeholder="e.g. David Miller"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="clientEmail">
            Business Email *
          </label>
          <input
            type="email"
            id="clientEmail"
            className="form-input"
            placeholder="david@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="clientPhone">
            Phone / WhatsApp Number
          </label>
          <input
            type="tel"
            id="clientPhone"
            className="form-input"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="clientBudget">
            Estimated Budget Range
          </label>
          <select
            id="clientBudget"
            className="form-select"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="Under ₹25,000">Under ₹25,000 (MVP / Starter Website)</option>
            <option value="₹25,000 - ₹75,000">
              ₹25,000 - ₹75,000 (Business Web / Mobile App)
            </option>
            <option value="₹75,000 - ₹2,00,000">
              ₹75,000 - ₹2,00,000 (E-Commerce / Smart POS)
            </option>
            <option value="₹2,00,000+">₹2,00,000+ (Enterprise &amp; Multi-Store Suite)</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="clientSubject">
          Project Subject / Topic
        </label>
        <input
          type="text"
          id="clientSubject"
          className="form-input"
          placeholder="e.g. Next-Gen POS System Architecture & Retail Deployment"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="projectMessage">
          Tell Us About Your Project &amp; Goals
        </label>
        <textarea
          id="projectMessage"
          className="form-textarea"
          placeholder="Describe your product requirements, required hardware/APIs, or specific timeline goals..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="form-group" style={{ marginBottom: 18 }}>
        <label
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            fontSize: "0.82rem",
            lineHeight: 1.5,
            color: "var(--text-secondary)",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            required
            style={{ marginTop: 3, width: 16, height: 16, accentColor: "#2563eb", flexShrink: 0 }}
          />
          <span>
            I explicitly consent to Open IT Solutions processing my inquiry data to respond to my
            request, in accordance with the{" "}
            <Link href="/privacy-policy" style={{ color: "var(--accent-blue)", textDecoration: "underline" }}>
              Privacy, DPDP &amp; GDPR Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" style={{ color: "var(--accent-blue)", textDecoration: "underline" }}>
              Terms
            </Link>
            . *
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg"
        id="submitInquiryBtn"
        style={{ width: "100%" }}
        disabled={submitting}
      >
        <span>{submitting ? "Transmitting Inquiry..." : "Submit Project RFP"}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>

      <p
        style={{
          fontSize: "0.78rem",
          color: "var(--text-muted)",
          textAlign: "center",
          marginTop: 14,
        }}
      >
        🛡️ No spam ever. We reply within 2 business hours with technical insights.
      </p>
    </form>
  );
}
