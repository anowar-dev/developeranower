"use client";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { contactData } from "@/app/data/contactData";
import { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "62134346-0834-45e0-ae91-7cfa9befffb6");

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    if (data.success) {
      setStatus("Message sent successfully ✅");
      setIsSubmitted(true); // ফর্ম সাবমিট হলে hide করার trigger
      e.target.reset();
    } else {
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <section id="contact" className="text-white scroll-m-20">
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {contactData.title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-center text-gray-400 max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {contactData.description}
      </motion.p>

      <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
        {/* LEFT SIDE: Contact Info */}
        <motion.div
          className="bg-[#0c0f1e] p-6 rounded-lg border border-blue-900 shadow-md"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-6">{contactData.subtitle}</h3>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-[#3a86ff]" />
              <a href={`mailto:${contactData.email}`} className="hover:underline">
                {contactData.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaWhatsapp className="text-[#3a86ff]" />
              <a
                href={`https://wa.me/${contactData.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {contactData.whatsapp}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#3a86ff]" />
              <a href={`tel:${contactData.phone}`} className="hover:underline">
                {contactData.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#3a86ff]" />
              <span>{contactData.address}</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        {isSubmitted ? (
          // Success Message UI
          <motion.div
            className="bg-[#0c0f1e] p-6 rounded-lg border border-green-600 shadow-md flex flex-col justify-center items-center text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xl text-green-400 mb-4">{status}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors cursor-pointer"
            >
              OK
            </button>
          </motion.div>
        ) : (
          // Contact Form
          <motion.form
            onSubmit={handleSubmit}
            className="bg-[#0c0f1e] p-6 rounded-lg border border-blue-900 shadow-md space-y-4"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Name */}
            <div>
              <label className="block mb-1">Name *</label>
              <input
                type="text"
                name="name"
                required
                className="w-full p-3 rounded bg-[#1a1f3c] border border-blue-900 focus:border-[#3a86ff] outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full p-3 rounded bg-[#1a1f3c] border border-blue-900 focus:border-[#3a86ff] outline-none"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block mb-1">Mobile *</label>
              <input
                type="text"
                name="mobile"
                required
                className="w-full p-3 rounded bg-[#1a1f3c] border border-blue-900 focus:border-[#3a86ff] outline-none"
              />
            </div>

            {/* Service Select */}
            <div>
              <label className="block mb-1">Service (Optional)</label>
              <select
                name="service"
                className="w-full p-3 rounded bg-[#1a1f3c] border border-blue-900 focus:border-[#3a86ff] outline-none"
              >
                <option value="">Select a service</option>
                {contactData.services.map((service, idx) => (
                  <option key={idx} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block mb-1">Message</label>
              <textarea
                name="message"
                rows="4"
                className="w-full p-3 rounded bg-[#1a1f3c] border border-blue-900 focus:border-[#3a86ff] outline-none"
              ></textarea>
            </div>

            {/* Status Message */}
            {status && status !== "Sending..." && (
              <p className="text-sm text-green-400">{status}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-transparent cursor-pointer transition-colors p-3 rounded-lg font-medium border border-blue-600"
            >
              {status === "Sending..." ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
