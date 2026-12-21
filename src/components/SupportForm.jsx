import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

const SUPPORT_EMAIL = "dmdindiamom@gmail.com";

export default function SupportForm() {
  const [form, setForm] = useState({
    name: "",
    city: "",
    phoneOrEmail: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState("");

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
      next.phoneOrEmail = "Please provide a phone number or email so we can reach you.";
    if (form.message.trim().length < 10)
      next.message = "Please share a short note (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildMailtoUrl();
    setMailtoUrl(url);
    setSubmitted(true);
    window.location.href = url;
  };

  if (submitted) {
    return (
      <div className="bg-sage-50 border border-sage-100 rounded-2xl p-8 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-sage-600 mx-auto" />
        <h3 className="text-xl font-semibold text-sage-800">
          Almost done, {form.name}. Please hit Send in your email app.
        </h3>
        <p className="text-ink/80 max-w-md mx-auto">
          We opened your email app with a pre-filled message addressed to{" "}
          <strong className="break-all">{SUPPORT_EMAIL}</strong>. Once you send
          it, a volunteer mother from our community will reach out gently via{" "}
          <strong>{form.phoneOrEmail}</strong>.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 bg-sage-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-700 transition"
          >
            <Mail className="w-4 h-4" />
            Open Email App Again
          </a>
          <button
            type="button"
            onClick={() => {
              setForm({ name: "", city: "", phoneOrEmail: "", message: "" });
              setMailtoUrl("");
              setSubmitted(false);
            }}
            className="text-sm font-medium text-sage-700 underline py-2"
          >
            Send another message
          </button>
        </div>
        <p className="text-xs text-ink/60">
          If nothing opened, please email us directly at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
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
          className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30"
        />
        {errors.name && <p className="text-sm text-terracotta-600 mt-1">{errors.name}</p>}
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
            className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30"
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
            className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30"
          />
          {errors.phoneOrEmail && (
            <p className="text-sm text-terracotta-600 mt-1">{errors.phoneOrEmail}</p>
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
          className="w-full rounded-lg border border-sage-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-600/30"
        />
        {errors.message && (
          <p className="text-sm text-terracotta-600 mt-1">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto bg-sage-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-sage-700 transition"
      >
        Connect with a Mother Support Group
      </button>
    </form>
  );
}
