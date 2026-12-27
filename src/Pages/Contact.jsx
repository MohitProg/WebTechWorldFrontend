import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { profileData, socialLinks } from "@/data/portfolioData";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Contact — ${profileData.name}`;
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (profileData.email) {
      const subject = encodeURIComponent(`Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    }

    setSubmitted(true);
    toast.success("Message prepared. Thank you for reaching out!");
  };

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <div className="editorial-container py-12 sm:py-20">
      <header className="max-w-2xl space-y-3 border-b border-border pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
          Contact
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
          Get in touch
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Have a question about an article, a project idea, or an opportunity?
          Reach out directly via email, phone, or any of the profiles below.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Direct Channels */}
        <Reveal className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Direct Details
            </h2>

            {profileData.email && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-foreground hover:text-brand transition-colors truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{profileData.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-brand" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}

            {profileData.phone && (
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground hover:border-foreground/25 hover:text-brand transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{profileData.phone}</span>
              </a>
            )}

            {profileData.location && (
              <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{profileData.location}</span>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Social Profiles
            </h2>
            <div className="space-y-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-foreground/25 hover:bg-secondary/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand transition-colors" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {social.name}
                        </p>
                        <p className="truncate font-mono text-xs text-muted-foreground">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Message Form */}
        <Reveal className="lg:col-span-7" delay={80}>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-brand" />
                <h2 className="font-serif text-2xl font-medium text-foreground">
                  Thank you for your message
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  Your email client should have opened with your draft message
                  addressed to {profileData.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      placeholder="Your name"
                      className={`w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-colors ${
                        errors.name
                          ? "border-destructive"
                          : "border-border focus:border-foreground/40"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      placeholder="you@example.com"
                      className={`w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-colors ${
                        errors.email
                          ? "border-destructive"
                          : "border-border focus:border-foreground/40"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Write your message here..."
                    className={`w-full resize-y rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-colors ${
                      errors.message
                        ? "border-destructive"
                        : "border-border focus:border-foreground/40"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Opens your default email client with this message.
                  </p>
                  <button type="submit" className="cmn-btn">
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
