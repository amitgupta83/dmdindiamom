import { useState } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";

const SUPPORT_EMAIL = "dmdindiamom@gmail.com";
const EMAILJS_SERVICE_ID = "service_wxguffr";
const EMAILJS_TEMPLATE_ID = "template_9uvy3gd";
const EMAILJS_PUBLIC_KEY = "lsEIDPW_CjRnn0bq1";

export default function SupportForm() {
  const [form, setForm] = useState({
    name: "",
    city: "",
    phoneOrEmail: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildMailtoUrl = () => {
    const subject = `Support Group Request from ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `City / State: ${form.city.trim() || "Not provided"}`,
      `Phone or Email: ${form.phoneOrEmail.trim()}`,
      "",
      "Message:",
      form.message.trim(),
    ].join("\n");

    return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please share your name.";
    if (!form.phoneOrEmail.trim())
      next.phoneOrEmail =
        "Please provide a phone number or email so we can reach you.";
    if (form.message.trim().length < 10)
      next.message = "Please share a short note (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    const fullMessage = form.city.trim()
      ? `${form.message.trim()}\n\nCity / State: ${form.city.trim()}`
      : form.message.trim();

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name.trim(),
          phonenumber: form.phoneOrEmail.trim(),
          message: fullMessage,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS send error:", err);
      setSubmitError(
        "We could not send your message right now. Please try again in a moment, or email us directly using the link below."
      );
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-sage-50 border border-sage-100 rounded-2xl p-8 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-sage-600 mx-auto" />
        <h3 className="text-xl font-semibold text-sage-800">
          Thank you, {form.name}. You are not alone.
        </h3>
        <p className="text-ink/80 max-w-md mx-auto">
          Your message has been sent to{" "}
          <strong className="break-all">{SUPPORT_EMAIL}</strong>. A volunteer
          mother from our community will reach out gently via{" "}
          <strong>{form.phoneOrEmail}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", city: "", phoneOrEmail: "", message: "" });
            setSubmitError("");
            setSubmitted(false);
          }}
          className="text-sm font-medium text-sage-700 underline pt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-sage-100 p-6 sm:p-8 space-y-5"
    >
      <div>
        <label className="block text-sm font-medium text-sage-800 mb-1">
          Your Name *
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g., Priya Sharma"
          disabled={sending}
          className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30 disabled:opacity-60"
        />
        {errors.name && (
          <p className="text-sm text-terracotta-600 mt-1">{errors.name}</p>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-sage-800 mb-1">
            City / State (optional)
          </label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="e.g., Pune, Maharashtra"
            disabled={sending}
            className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30 disabled:opacity-60"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-sage-800 mb-1">
            Phone or Email *
          </label>
          <input
            type="text"
            value={form.phoneOrEmail}
            onChange={(e) => setForm({ ...form, phoneOrEmail: e.target.value })}
            placeholder="Email or WhatsApp number"
            disabled={sending}
            className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30 disabled:opacity-60"
          />
          {errors.phoneOrEmail && (
            <p className="text-sm text-terracotta-600 mt-1">
              {errors.phoneOrEmail}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-sage-800 mb-1">
          How can we support you? *
        </label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share as little or as much as you feel comfortable..."
          disabled={sending}
          className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30 disabled:opacity-60"
        />
        {errors.message && (
          <p className="text-sm text-terracotta-600 mt-1">{errors.message}</p>
        )}
      </div>

      {submitError && (
        <div className="bg-terracotta-100/70 border border-terracotta-500/40 rounded-lg p-4 text-sm text-ink/85 flex gap-2.5 items-start">
          <AlertCircle className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
          <p>
            {submitError}{" "}
            <a
              href={buildMailtoUrl()}
              className="font-semibold text-sage-700 underline"
            >
              Email {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sage-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-sage-700 transition disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {sending && <Loader2 className="w-4 h-4 animate-spin" />}
        {sending ? "Sending..." : "Connect with a Mother Support Group"}
      </button>
    </form>
  );
}
