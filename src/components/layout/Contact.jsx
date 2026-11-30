import React, { useState } from "react";
import { Mail, MapPin, Twitter, Github, Linkedin, AtSign, ArrowUpRight, Copy, Check } from "lucide-react";
import { motion } from "motion/react";

function Contact() {
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText("avishekadhikary42@gmail.com");
            setCopied(true);
            setCopyError(false);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopyError(true);
        }
    };

    const socials = [
        {
            name: "GitHub",
            url: "https://github.com/avishek0769",
            icon: <Github size={16} />,
        },
        {
            name: "LinkedIn",
            url: "https://linkedin.com/in/avishekadhikary",
            icon: <Linkedin size={16} />,
        },
        {
            name: "X (Twitter)",
            url: "https://x.com/avishek0769",
            icon: <Twitter size={16} />,
        },
        {
            name: "Medium",
            url: "https://medium.com/@avishekadhikary",
            icon: <img src="/medium.webp" alt="Medium" className="w-4 h-4 invert shrink-0" />,
        },
    ];

    return (
        <section
            id="contact"
            aria-label="Contact Information"
            className="py-24 px-4 sm:px-6 md:px-10 max-w-5xl mx-auto text-paper relative z-10 bg-transparent scroll-mt-20"
        >
            {/* Header Badge & Title */}
            <div className="flex flex-col items-center text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-paper text-balance leading-tight"
                >
                    Get in touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-muted text-base sm:text-lg max-w-2xl mt-4 leading-relaxed"
                >
                    I'm open to full-time engineering roles, freelance opportunities, and collaborative projects. Reach
                    out anytime.
                </motion.p>
            </div>

            {/* Clean Row-Based Contact List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                viewport={{ once: true }}
                className="flex flex-col gap-2"
            >
                {/* Row 1: Email */}
                <div className="flex flex-col sm:flex-row items-center max-[760px]:items-start max-[760px]:text-left justify-between gap-4 py-6 border-b border-zinc-800/80">
                    <div className="flex items-center justify-center max-[760px]:items-start max-[760px]:text-left max-[760px]:justify-start sm:justify-start gap-3.5 shrink-0 w-full sm:w-auto">
                        <div className="p-2.5 rounded-xl bg-accent-soft border border-line text-highlight shrink-0">
                            <Mail size={18} />
                        </div>
                        <div className="text-left">
                            <p className="text-xs uppercase tracking-[0.04em] font-semibold text-muted">
                                Email Address
                            </p>
                            <p className="text-base sm:text-lg font-medium text-paper">avishekadhikary42@gmail.com</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-center max-[760px]:items-start max-[760px]:text-left max-[760px]:justify-start sm:justify-end gap-2.5 w-full sm:w-auto">
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label={copyError ? "Select the email address to copy it" : "Copy email address"}
                            className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-[5px] border text-xs font-medium transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:not-disabled:border-accent focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center gap-2 cursor-pointer ${
                                copied
                                    ? "bg-accent-soft border-line text-accent"
                                    : "bg-surface border-zinc-800 text-muted hover:bg-surface hover:text-paper"
                            }`}
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copied ? "Copied" : copyError ? "Select email" : "Copy Email"}</span>
                        </button>

                        <a
                            href="mailto:avishekadhikary42@gmail.com"
                            className="min-h-[44px] px-4 py-2 rounded-[5px] bg-accent hover:bg-highlight border border-accent hover:border-highlight text-ink text-xs font-medium transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center gap-1.5 cursor-pointer"
                        >
                            <span>Send Email</span>
                            <ArrowUpRight size={14} />
                        </a>
                    </div>
                    <span className="sr-only" role="status" aria-live="polite">
                        {copied
                            ? "Email address copied."
                            : copyError
                              ? "Could not copy the email address. Select the address to copy it."
                              : ""}
                    </span>
                </div>

                {/* Row 2: Location */}
                <div className="flex flex-col sm:flex-row items-center max-[760px]:items-start max-[760px]:text-left justify-between gap-4 py-6 border-b border-zinc-800/80">
                    <div className="flex items-center justify-center max-[760px]:items-start max-[760px]:text-left max-[760px]:justify-start sm:justify-start gap-3.5 shrink-0 w-full sm:w-auto">
                        <div className="p-2.5 rounded-xl bg-accent-soft border border-line text-highlight shrink-0">
                            <MapPin size={18} />
                        </div>
                        <div className="text-left">
                            <p className="text-xs uppercase tracking-[0.04em] font-semibold text-muted">Location</p>
                            <p className="text-base sm:text-lg font-medium text-paper">Kolkata, West Bengal, India</p>
                        </div>
                    </div>

                    <span className="text-xs text-muted bg-surface border border-zinc-800 px-3.5 py-1.5 rounded-full w-fit mx-auto sm:mx-0 max-[760px]:mx-0">
                        Open to Remote &amp; On-site Opportunities
                    </span>
                </div>

                {/* Row 3: Online Profiles */}
                <div className="flex flex-col sm:flex-row items-center max-[760px]:items-start max-[760px]:text-left justify-between gap-4 py-6 border-b border-zinc-800/80">
                    <div className="flex items-center justify-center max-[760px]:items-start max-[760px]:text-left max-[760px]:justify-start sm:justify-start gap-3.5 shrink-0 w-full sm:w-auto">
                        <div className="p-2.5 rounded-xl bg-accent-soft border border-line text-highlight shrink-0">
                            <AtSign size={18} aria-hidden="true" />
                        </div>
                        <div className="text-left">
                            <p className="text-xs uppercase tracking-[0.04em] font-semibold text-muted">
                                Socials &amp; Profiles
                            </p>
                            <p className="text-base font-medium text-paper">Find me around the web</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center max-[760px]:items-start max-[760px]:text-left max-[760px]:justify-start sm:justify-end gap-2 w-full sm:w-auto">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-[44px] items-center gap-2 px-3.5 py-2 rounded-[5px] bg-surface border border-zinc-800 hover:border-zinc-700 text-muted hover:text-paper text-xs font-medium transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:scale-[1.02] hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer"
                            >
                                {s.icon}
                                <span>{s.name}</span>
                                <ArrowUpRight size={12} className="text-muted" />
                            </a>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Bottom Call to Action Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                viewport={{ once: true }}
                className="mt-12 bg-surface border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center max-[760px]:items-start justify-between gap-6 text-center max-[760px]:text-left sm:text-left"
            >
                <div>
                    <h3 className="text-lg sm:text-xl font-bold text-paper text-balance mb-1">
                        Discuss a role, client project, or collaboration.
                    </h3>
                    <p className="text-sm text-muted">Connect with me directly on LinkedIn or drop an email anytime.</p>
                </div>
                <a
                    href="https://linkedin.com/in/avishekadhikary"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] justify-center shrink-0 px-6 py-3 bg-accent hover:bg-highlight border border-accent hover:border-highlight text-ink rounded-[5px] font-semibold text-sm transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center gap-2 cursor-pointer"
                >
                    <Linkedin size={16} />
                    <span>Message me on LinkedIn</span>
                    <ArrowUpRight size={16} />
                </a>
            </motion.div>
        </section>
    );
}

export default Contact;
