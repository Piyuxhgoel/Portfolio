"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  KaggleIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";
import { BlurText, Magnet, SpotlightCard } from "./ReactBits";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  const socialLinks = [
    {
      label: "GitHub",
      handle: "Repositories & Notebooks",
      href: PORTFOLIO_PROFILE.github,
      icon: <GitHubIcon className="h-5 w-5" />,
    },
    {
      label: "LinkedIn",
      handle: "Experience & Connections",
      href: PORTFOLIO_PROFILE.linkedin,
      icon: <LinkedInIcon className="h-5 w-5" />,
    },
    {
      label: "Kaggle",
      handle: "Datasets & Competitions",
      href: PORTFOLIO_PROFILE.kaggle,
      icon: <KaggleIcon className="h-5 w-5" />,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-espresso-900 py-20 text-cream-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Direct links */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-caramel-500">
              04 / Contact Me
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-cream-50 sm:text-4xl">
              <BlurText text="Let's build data-driven systems together." />
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-cream-300">
              Interested in collaborating on machine learning research, data
              analysis, or deep learning applications? Reach out directly or
              connect on my profiles below.
            </p>

            {/* Email Copy Card */}
            <SpotlightCard
              spotlightColor="rgba(234, 219, 192, 0.14)"
              className="mt-8 rounded-2xl border border-mocha-800 bg-espresso-950/70 p-5 transition-colors hover:border-caramel-500/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-caramel-500/20 text-caramel-500 shadow-[0_3px_0_rgba(164,107,63,0.4)]">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cream-300">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="font-medium text-cream-50 transition-colors hover:text-caramel-500"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                </div>
                <Magnet strength={0.2}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-chestnut-700 bg-mocha-800/60 px-4 py-2 text-xs font-semibold text-cream-100 transition-colors hover:border-caramel-500 hover:bg-caramel-500 hover:text-cream-50"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </Magnet>
              </div>
            </SpotlightCard>

            {/* Important Social Links */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {socialLinks.map((social) => (
                <SpotlightCard
                  key={social.label}
                  spotlightColor="rgba(164, 107, 63, 0.25)"
                  className="rounded-2xl border border-mocha-800 bg-espresso-950/50 transition-all hover:border-caramel-500 hover:bg-mocha-800/40"
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between p-4"
                  >
                    <div className="flex items-center justify-between text-cream-200">
                      {social.icon}
                      <ArrowUpRightIcon className="h-4 w-4 text-cream-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-caramel-500" />
                    </div>
                    <div className="mt-4">
                      <p className="font-serif text-lg font-semibold text-cream-50">
                        {social.label}
                      </p>
                      <p className="text-xs text-cream-300">{social.handle}</p>
                    </div>
                  </a>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right column: Cream contrast contact card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-sand-400/30 bg-cream-100 p-6 text-espresso-900 shadow-2xl sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-espresso-900">
                Send a Quick Note
              </h3>
              <p className="mt-1 text-sm text-chestnut-700">
                Share a project idea, role inquiry, or question about any of my
                notebooks.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-caramel-500/40 bg-cream-200 p-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-espresso-900 text-cream-50">
                    <CheckIcon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-serif text-xl font-semibold text-espresso-900">
                    Message Received
                  </h4>
                  <p className="mt-2 text-sm text-chestnut-700">
                    Thanks for reaching out! Feel free to also email me directly
                    at{" "}
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="font-semibold text-caramel-600 underline"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-full bg-espresso-900 px-5 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-caramel-500"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-mocha-800"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-xl border border-sand-400 bg-cream-50 px-4 py-3 text-sm text-espresso-900 placeholder:text-chestnut-700/60 transition-colors focus:border-caramel-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-mocha-800"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-xl border border-sand-400 bg-cream-50 px-4 py-3 text-sm text-espresso-900 placeholder:text-chestnut-700/60 transition-colors focus:border-caramel-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-mocha-800"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your ML project or opportunity..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-sand-400 bg-cream-50 px-4 py-3 text-sm text-espresso-900 placeholder:text-chestnut-700/60 transition-colors focus:border-caramel-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-espresso-900 px-6 py-3.5 text-sm font-semibold text-cream-50 shadow-[0_5px_0_#A46B3F] transition-all hover:-translate-y-0.5 hover:bg-caramel-500 hover:shadow-[0_6px_0_#2B1D16]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
