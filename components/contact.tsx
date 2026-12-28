"use client";

import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

interface FormStatus {
  type: "success" | "error";
  text: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  const contactItems = [
    {
      icon: <FiMail size={18} />,
      text: "muazalmuttaki@gmail.com",
      href: "mailto:muazalmuttaki@gmail.com",
      external: false,
    },
    {
      icon: <FaWhatsapp size={22} />,
      text: "+880 1568382958",
      href: "https://wa.me/8801568382958",
      external: true,
    },
    {
      icon: <FiPhone size={18} />,
      text: "+880 1902385062",
      href: "tel:+8801902385062",
      external: false,
    },
    {
      icon: <FiMapPin size={18} />,
      text: "Bangladesh",
      href: "https://www.google.com/maps/place/Bangladesh",
      external: true,
    },
  ];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: "error", text: "Please fill all fields!" });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
        message?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          type: "error",
          text: data?.error || "Failed to send message. Try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data?.message || "Message sent successfully!",
      });
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-8 bg-gray-50">
      {/* Max width 1200px */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
        >
          {/* Left Info */}
          <div className="p-8 sm:p-10">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-900 root">
              Contact Information
            </h2>
            <p className="mt-3 text-gray-600">
              Have a project in mind or just want to chat? Feel free to reach
              out.
            </p>

            <div className="mt-10 space-y-6">
              {contactItems.map((item, i) => (
                <motion.a
                  key={item.text}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 cursor-pointer text-gray-700 hover:text-blue-600 transition"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-full border border-blue-600 text-blue-600 shadow-sm hover:bg-blue-600 hover:text-white transition">
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="p-8 sm:p-10 bg-gray-50">
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              {/* Hidden Honeypot Field (Anti-spam) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
              >
                <label
                  htmlFor="contact-name"
                  className="block text-sm text-gray-600 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={loading}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.15)] disabled:opacity-60"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <label
                  htmlFor="contact-email"
                  className="block text-sm text-gray-600 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.15)] disabled:opacity-60"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <label
                  htmlFor="contact-message"
                  className="block text-sm text-gray-600 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  disabled={loading}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none focus:outline-none focus:border-blue-600 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.15)] disabled:opacity-60"
                />
              </motion.div>

              {status && (
                <p
                  role={status.type === "error" ? "alert" : "status"}
                  className={`text-sm font-medium rounded-lg px-4 py-3 ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {status.text}
                </p>
              )}

              <motion.div
                whileHover={loading ? undefined : { scale: 1.03 }}
                whileTap={loading ? undefined : { scale: 0.97 }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition shadow-sm cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-blue-600"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </motion.div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
