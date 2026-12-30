
import { useState } from "react";

import { motion } from "motion/react";

import {
  Mail,
  Send,
  MessageCircle,
  Code2,
  Lightbulb,
} from "lucide-react";

function Contact() {

  // Form field values

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Submission state

  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });

  // Update form fields

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

  };

  // Submit contact form

  const handleSubmit = async (event) => {

    event.preventDefault();

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    // Check Formspree configuration

    if (
      !endpoint ||
      endpoint.includes("REPLACE_WITH_FORM_ID")
    ) {

      setStatus({
        type: "error",
        message:
          "Contact form is not connected yet. Configure your Formspree endpoint in .env.local.",
      });

      return;
    }

    setIsSending(true);

    setStatus({
      type: "idle",
      message: "",
    });

    try {

      const response = await fetch(endpoint, {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(formData),

      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {

        const errorMessage =
          result.errors
            ?.map((error) => error.message)
            .join(" ") ||
          "Your message could not be sent. Please try again.";

        throw new Error(errorMessage);

      }

      // Successful submission

      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been submitted successfully.",
      });

      // Clear form fields

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });

    } finally {

      setIsSending(false);

    }

  };

  return (

    <section
      id="contact"
      className="scroll-mt-20 border-t border-zinc-800 py-24"
    >

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        {/* Section heading */}

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          05 / Get In Touch
        </p>

        <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">

          Let's start a
          <span className="text-blue-400">
            {" "}conversation.
          </span>

        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">

          Whether you have a project idea, a development
          opportunity or simply want to connect, feel free
          to send me a message.

        </p>

        {/* Contact layout */}

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left information panel */}

          <div className="flex flex-col justify-between gap-8">

            <div>

              <h3 className="text-xl font-semibold text-white">
                Have something in mind?
              </h3>

              <p className="mt-4 text-sm leading-8 text-zinc-400">

                I'm interested in connecting with people
                who share an interest in technology,
                software development and meaningful
                digital solutions.

              </p>

            </div>

            {/* Contact interests */}

            <div className="space-y-5">

              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">

                  <Code2 size={22} />

                </div>

                <div>

                  <h4 className="text-sm font-semibold text-white">
                    Software Development
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    Web applications, software projects
                    and technical collaboration.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">

                  <Lightbulb size={22} />

                </div>

                <div>

                  <h4 className="text-sm font-semibold text-white">
                    Ideas & Innovation
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    Technology discussions, problem-solving
                    and innovative solutions.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">

                  <MessageCircle size={22} />

                </div>

                <div>

                  <h4 className="text-sm font-semibold text-white">
                    Professional Connections
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    Networking, mentorship and career
                    opportunities.
                  </p>

                </div>

              </div>

            </div>

            {/* Email invitation */}

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">

              <div className="flex items-center gap-3">

                <Mail size={21} className="text-blue-400" />

                <p className="text-sm font-medium text-zinc-200">
                  Send me a message using the form.
                </p>

              </div>

            </div>

          </div>

          {/* Contact form */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">

            <h3 className="text-xl font-semibold text-white">
              Send a message
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Fill in the details below and I'll receive
              your message through email.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              {/* Name and email */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                  />

                </div>

                <div>

                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                  />

                </div>

              </div>

              {/* Subject */}

              <div>

                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  maxLength={150}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  minLength={10}
                  maxLength={5000}
                  className="w-full resize-y rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm leading-7 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />

              </div>

              {/* Submission feedback */}

              {status.message && (

                <p
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`rounded-lg border p-3 text-sm leading-6 ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-red-500/30 bg-red-500/10 text-red-400"
                  }`}
                >

                  {status.message}

                </p>

              )}

              {/* Submit button */}

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-blue-500 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >

                {isSending ? "Sending Message..." : "Send Message"}

                <Send size={17} />

              </button>

            </form>

          </div>

        </div>

      </motion.div>

    </section>

  );

}

export default Contact;
