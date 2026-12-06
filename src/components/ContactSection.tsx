import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_AVATAR_URL } from '../data/defaultPortfolio';
import { PortfolioProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setErrorMsg('Please enter a valid email.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    profile.email
  )}?subject=${encodeURIComponent(
    `Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Elijah,\n\n${message}\n\n${name} (${senderEmail})`
  )}`;

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-5xl font-black text-[#050505] dark:text-white tracking-tight mb-10 drop-shadow-[0_2px_14px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
          Contact
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Background-Free Cutout Portrait Side */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center items-end"
          >
            <img
              src={CONTACT_AVATAR_URL}
              alt={profile.fullName}
              referrerPolicy="no-referrer"
              className="w-full max-w-[380px] lg:max-w-[440px] h-[500px] sm:h-[560px] lg:h-[600px] object-contain object-bottom portrait-blend-mask drop-shadow-[0_20px_42px_rgba(0,0,0,0.5)] dark:drop-shadow-[0_24px_50px_rgba(0,0,0,0.85)]"
            />
          </motion.div>

          {/* Simple Direct Contact & Minimal Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-center space-y-5"
          >
            <div className="rounded-2xl border border-black/15 dark:border-white/20 bg-white/90 dark:bg-[#0B0D14]/88 px-6 py-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="min-w-0">
                <a
                  href={`mailto:${profile.email}`}
                  className="block text-sm sm:text-base font-bold text-[#050505] dark:text-white hover:opacity-75 transition-opacity truncate"
                >
                  {profile.email}
                </a>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{profile.location}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/20 dark:border-white/20 bg-[#ECEBE6] dark:bg-[#161924] text-xs font-bold text-[#050505] dark:text-white hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-black/15 dark:border-white/20 bg-white/90 dark:bg-[#0B0D14]/88 p-6 sm:p-7 shadow-lg">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto w-10 h-10 rounded-full border border-black/20 dark:border-white/20 flex items-center justify-center">
                    <Check className="w-5 h-5 text-[#050505] dark:text-white" />
                  </div>
                  <p className="text-lg font-bold text-[#050505] dark:text-white">
                    Ready to send
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#050505] dark:bg-white text-white dark:text-[#050505] text-xs font-bold hover:opacity-85 transition-opacity"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setSenderEmail('');
                        setMessage('');
                      }}
                      className="inline-flex items-center px-5 py-2.5 rounded-full border border-black/20 dark:border-white/20 text-xs font-semibold text-[#050505] dark:text-white hover:opacity-80 transition-opacity"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      id="contact-name"
                      type="text"
                      aria-label="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F4] dark:bg-[#050505] border border-black/15 dark:border-white/15 text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#050505] dark:focus:border-white"
                    />

                    <input
                      id="contact-email"
                      type="email"
                      aria-label="Email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="Email"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F4] dark:bg-[#050505] border border-black/15 dark:border-white/15 text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#050505] dark:focus:border-white"
                    />
                  </div>

                  <textarea
                    id="contact-message"
                    aria-label="Message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F5F4] dark:bg-[#050505] border border-black/15 dark:border-white/15 text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#050505] dark:focus:border-white resize-y"
                  />

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#050505] dark:bg-white text-white dark:text-[#050505] text-xs font-bold hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://my-social-media-online-2.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 bg-white/85 dark:bg-[#0B0D14]/85 text-xs font-bold text-[#050505] dark:text-white hover:bg-[#050505] hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-colors whitespace-nowrap"
              >
                <span>Vhasty Tech</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://ghana-rent-portal.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 bg-white/85 dark:bg-[#0B0D14]/85 text-xs font-bold text-[#050505] dark:text-white hover:bg-[#050505] hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-colors whitespace-nowrap"
              >
                <span>ElifRent</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://b-render-website.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 dark:border-white/25 bg-white/85 dark:bg-[#0B0D14]/85 text-xs font-bold text-[#050505] dark:text-white hover:bg-[#050505] hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-colors whitespace-nowrap"
              >
                <span>B-Render</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
