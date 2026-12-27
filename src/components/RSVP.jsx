import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { submitRSVP, isSupabaseConfigured } from "../services/supabase";
import { translations } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { LotusDivider } from "./Ornament";

const initialForm = {
  guestName: "",
  contactNumber: "",
  attendance: "attending",
  guestCount: 1,
  message: "",
};

export default function RSVP() {
  const { lang } = useLanguage();
  const t = translations[lang].rsvp;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "", demoMode: false });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.guestName.trim()) {
      nextErrors.guestName = t.errName;
    }
    if (!form.contactNumber.trim()) {
      nextErrors.contactNumber = t.errPhoneRequired;
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.contactNumber.trim())) {
      nextErrors.contactNumber = t.errPhoneInvalid;
    }
    if (form.attendance === "attending") {
      const count = Number(form.guestCount);
      if (!Number.isInteger(count) || count < 1 || count > 15) {
        nextErrors.guestCount = t.errGuests;
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "idle", message: "", demoMode: false });

    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await submitRSVP(form);
      setStatus({
        type: "success",
        message: result.message,
        demoMode: Boolean(result.demoMode),
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Something went wrong. Please try again.",
        demoMode: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="py-20 sm:py-28 px-4 bg-[#F5EFE2]/65 border-t border-[#E3CFA3]"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#7A5C22]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#2E261C]">
            {t.heading}
          </h2>
          <LotusDivider className="my-6" />
          <p className="text-sm sm:text-base text-[#7D6E58]">
            {t.subtitle}
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mt-6 border border-[#E3CFA3] bg-[#FCF9F2] px-4 py-3 text-xs text-[#7D6E58] text-center">
            {t.demoNote}
          </div>
        )}

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-8 rounded-t-[160px] rounded-b-2xl border border-[#E3CFA3]/90 bg-[#FCF9F2]/95 px-7 pt-24 pb-8 sm:px-12 sm:pt-28 sm:pb-10 space-y-6 shadow-[0_24px_60px_rgba(77,57,21,0.08)]"
        >
          <div>
            <label
              htmlFor="guestName"
              className="block text-xs uppercase tracking-[0.2em] text-[#2E261C] mb-2"
            >
              {t.nameLabel}
            </label>
            <input
              id="guestName"
              name="guestName"
              type="text"
              value={form.guestName}
              onChange={handleChange}
              placeholder={t.namePlaceholder}
              className="w-full border-b border-[#B48C43]/55 bg-transparent px-1 py-2.5 text-sm text-[#2E261C] focus:border-[#7A5C22] focus:outline-none transition-colors"
            />
            {errors.guestName && (
              <p className="mt-1.5 text-xs text-[#7A5C22]">{errors.guestName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contactNumber"
              className="block text-xs uppercase tracking-[0.2em] text-[#2E261C] mb-2"
            >
              {t.phoneLabel}
            </label>
            <input
              id="contactNumber"
              name="contactNumber"
              type="tel"
              value={form.contactNumber}
              onChange={handleChange}
              placeholder={t.phonePlaceholder}
              className="w-full border-b border-[#B48C43]/55 bg-transparent px-1 py-2.5 text-sm text-[#2E261C] focus:border-[#7A5C22] focus:outline-none transition-colors"
            />
            {errors.contactNumber && (
              <p className="mt-1.5 text-xs text-[#7A5C22]">{errors.contactNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="attendance"
                className="block text-xs uppercase tracking-[0.2em] text-[#2E261C] mb-2"
              >
                {t.attendanceLabel}
              </label>
              <select
                id="attendance"
                name="attendance"
                value={form.attendance}
                onChange={handleChange}
                className="w-full border-b border-[#B48C43]/55 bg-[#FCF9F2] px-1 py-2.5 text-sm text-[#2E261C] focus:border-[#7A5C22] focus:outline-none transition-colors"
              >
                <option value="attending">{t.attending}</option>
                <option value="unable">{t.unable}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="guestCount"
                className="block text-xs uppercase tracking-[0.2em] text-[#2E261C] mb-2"
              >
                {t.guestsLabel}
              </label>
              <input
                id="guestCount"
                name="guestCount"
                type="number"
                min={1}
                max={15}
                disabled={form.attendance !== "attending"}
                value={form.attendance === "attending" ? form.guestCount : 0}
                onChange={handleChange}
                className="w-full border-b border-[#B48C43]/55 bg-transparent px-1 py-2.5 text-sm text-[#2E261C] disabled:opacity-50 focus:border-[#7A5C22] focus:outline-none transition-colors"
              />
              {errors.guestCount && (
                <p className="mt-1.5 text-xs text-[#7A5C22]">{errors.guestCount}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs uppercase tracking-[0.2em] text-[#2E261C] mb-2"
            >
              {t.messageLabel}
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder={t.messagePlaceholder}
              className="w-full border-b border-[#B48C43]/55 bg-transparent px-1 py-2.5 text-sm text-[#2E261C] focus:border-[#7A5C22] focus:outline-none transition-colors"
            />
          </div>

          {status.type === "success" && (
            <div
              role="status"
              className="flex items-start gap-3 border border-[#B48C43] bg-[#F5EFE2]/60 p-4 text-sm text-[#2E261C]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#7A5C22] shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          {status.type === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 border border-[#7A5C22] bg-[#7A5C22]/10 p-4 text-sm text-[#7A5C22]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 border border-[#7A5C22] bg-[#7A5C22] px-6 py-3.5 text-xs uppercase tracking-[0.24em] text-[#FCF9F2] hover:bg-[#4D3915] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting ? t.submitting : t.submit}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
