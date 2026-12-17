import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { submitRSVP, isSupabaseConfigured } from "../services/supabase";
import { LotusDivider } from "./Ornament";

const initialForm = {
  guestName: "",
  contactNumber: "",
  attendance: "attending",
  guestCount: 1,
  message: "",
};

export default function RSVP() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "", demoMode: false });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.guestName.trim()) {
      nextErrors.guestName = "Please enter your full name.";
    }
    if (!form.contactNumber.trim()) {
      nextErrors.contactNumber = "Please enter a contact number.";
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.contactNumber.trim())) {
      nextErrors.contactNumber = "Please enter a valid phone number.";
    }
    if (form.attendance === "attending") {
      const count = Number(form.guestCount);
      if (!Number.isInteger(count) || count < 1 || count > 15) {
        nextErrors.guestCount = "Please enter between 1 and 15 guests.";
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
      className="py-20 sm:py-28 px-4 bg-[#E9DDC8]/35 border-t border-[#C6A15B]/30"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#641D2D]">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl text-[#292321]">
            RSVP
          </h2>
          <LotusDivider className="my-6" />
          <p className="text-sm sm:text-base text-[#5C524E]">
            Please confirm your attendance so we may prepare to welcome you warmly.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mt-6 border border-[#C6A15B]/60 bg-[#FAF6ED] px-4 py-3 text-xs text-[#5C524E] text-center">
            Demo Mode: Supabase environment variables are not set. Submissions are
            validated locally without remote persistence.
          </div>
        )}

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-8 border border-[#C6A15B]/55 bg-[#FAF6ED] p-6 sm:p-10 space-y-6 shadow-[0_16px_40px_rgba(41,35,33,0.05)]"
        >
          <div>
            <label
              htmlFor="guestName"
              className="block text-xs uppercase tracking-[0.2em] text-[#292321] mb-2"
            >
              Guest Name *
            </label>
            <input
              id="guestName"
              name="guestName"
              type="text"
              value={form.guestName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full border border-[#C6A15B]/50 bg-transparent px-4 py-3 text-sm text-[#292321] focus:border-[#641D2D] focus:outline-none"
            />
            {errors.guestName && (
              <p className="mt-1.5 text-xs text-[#641D2D]">{errors.guestName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contactNumber"
              className="block text-xs uppercase tracking-[0.2em] text-[#292321] mb-2"
            >
              Contact Number *
            </label>
            <input
              id="contactNumber"
              name="contactNumber"
              type="tel"
              value={form.contactNumber}
              onChange={handleChange}
              placeholder="+94 7X XXX XXXX"
              className="w-full border border-[#C6A15B]/50 bg-transparent px-4 py-3 text-sm text-[#292321] focus:border-[#641D2D] focus:outline-none"
            />
            {errors.contactNumber && (
              <p className="mt-1.5 text-xs text-[#641D2D]">{errors.contactNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="attendance"
                className="block text-xs uppercase tracking-[0.2em] text-[#292321] mb-2"
              >
                Attendance Confirmation *
              </label>
              <select
                id="attendance"
                name="attendance"
                value={form.attendance}
                onChange={handleChange}
                className="w-full border border-[#C6A15B]/50 bg-[#FAF6ED] px-4 py-3 text-sm text-[#292321] focus:border-[#641D2D] focus:outline-none"
              >
                <option value="attending">Joyfully Attending</option>
                <option value="unable">Unable to Attend</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="guestCount"
                className="block text-xs uppercase tracking-[0.2em] text-[#292321] mb-2"
              >
                Number of Guests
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
                className="w-full border border-[#C6A15B]/50 bg-transparent px-4 py-3 text-sm text-[#292321] disabled:opacity-50 focus:border-[#641D2D] focus:outline-none"
              />
              {errors.guestCount && (
                <p className="mt-1.5 text-xs text-[#641D2D]">{errors.guestCount}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs uppercase tracking-[0.2em] text-[#292321] mb-2"
            >
              Optional Message / Blessings
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="Share your wishes for Nalaka & Dasuni..."
              className="w-full border border-[#C6A15B]/50 bg-transparent px-4 py-3 text-sm text-[#292321] focus:border-[#641D2D] focus:outline-none"
            />
          </div>

          {status.type === "success" && (
            <div
              role="status"
              className="flex items-start gap-3 border border-[#C6A15B] bg-[#E9DDC8]/40 p-4 text-sm text-[#292321]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#641D2D] shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          {status.type === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 border border-[#641D2D] bg-[#641D2D]/10 p-4 text-sm text-[#641D2D]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 border border-[#641D2D] bg-[#641D2D] px-6 py-3.5 text-xs uppercase tracking-[0.24em] text-[#FAF6ED] hover:bg-[#4A1320] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting ? "Sending..." : "Confirm Attendance"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
