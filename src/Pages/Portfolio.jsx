import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import {
  educationList,
  experienceList,
  profileData,
  projectsList,
  skillCategories,
  socialLinks,
} from "@/data/portfolioData";

const Portfolio = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Portfolio — ${profileData.name}`;
  }, []);

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="editorial-container pt-14 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="text-brand">{profileData.role}</span>
              <span className="text-border">•</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {profileData.location}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tight text-foreground">
                {profileData.name}
              </h1>
              <p className="font-mono text-xs sm:text-sm text-muted-foreground">
                {profileData.stackHeadline}
              </p>
            </div>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              {profileData.tagline} Skilled in REST APIs, real-time features,
              and responsive UIs—focused on delivering scalable solutions and
              optimizing application performance.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects" className="cmn-btn gap-2">
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-secondary"
              >
                Contact Me
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-border text-sm text-muted-foreground">
              {profileData.email && (
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  <span>{profileData.email}</span>
                </a>
              )}
              {profileData.phone && (
                <a
                  href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  <span>{profileData.phone}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-start lg:justify-end order-1 lg:order-2">
            <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-border bg-card p-3">
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
                <img
                  src={profileData.homeAvatar}
                  alt={profileData.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <SectionHeader eyebrow="About Me" title="Background & perspective" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-foreground/85">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card p-6 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  Core Focus
                </h3>
                <ul className="space-y-3 text-sm text-foreground/85">
                  {profileData.interests.map((interest) => (
                    <li key={interest} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section id="experience" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Professional background"
            description="Roles building SaaS platforms, REST APIs, real-time streaming, and responsive React interfaces."
          />
        </Reveal>

        <div className="relative space-y-6 before:hidden sm:before:block sm:before:absolute sm:before:left-[1.2rem] sm:before:top-4 sm:before:bottom-4 sm:before:w-px sm:before:bg-border">
          {experienceList.map((exp, index) => (
            <Reveal key={`${exp.company}-${exp.role}-${index}`} delay={index * 60}>
              <div className="relative sm:pl-12">
                <span className="hidden sm:flex absolute left-[0.87rem] top-7 h-2.5 w-2.5 rounded-full border-2 border-brand bg-background" />
                <div className="rounded-xl border border-border bg-card p-6 sm:p-7 transition-colors duration-200 hover:border-foreground/20">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-brand">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-muted-foreground mt-0.5">
                          {exp.company}
                          {exp.location ? ` · ${exp.location}` : ""}
                        </p>
                      </div>
                    </div>
                    {exp.duration && (
                      <span className="font-mono text-xs text-muted-foreground rounded-md border border-border bg-secondary/60 px-2.5 py-1 self-start whitespace-nowrap">
                        {exp.duration}
                      </span>
                    )}
                  </div>

                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Tools & technologies"
            description="Technologies from my working stack across frontend, backend, real-time systems, databases, cloud storage, and AI tools."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, index) => (
            <Reveal key={group.category} delay={(index % 3) * 50}>
              <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                    {group.category}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-brand/40 hover:bg-brand-soft hover:text-brand"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Featured Projects"
            title="Selected work"
            description="Full-stack, real-time, and AI-powered applications built with modern web technologies."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsList.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Education & Certifications"
            title="Academic background"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {educationList.map((edu, index) => {
              const isCert = edu.type !== "Education";
              const Icon = isCert ? Award : GraduationCap;
              return (
                <div
                  key={index}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-brand">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground rounded-full border border-border bg-secondary/60 px-2.5 py-0.5">
                        {edu.type}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-medium leading-snug text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1.5">
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed">
                        {edu.details}
                      </p>
                    )}
                  </div>
                  {edu.duration && (
                    <p className="mt-5 pt-4 border-t border-border font-mono text-xs text-brand">
                      {edu.duration}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Contact Section */}
      <section id="contact" className="editorial-container py-14 sm:py-20">
        <Reveal>
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                  Contact
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Let’s build something together
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                  Open to connecting on Full Stack, React.js, Next.js, and
                  Node.js opportunities, collaborations, or technical
                  discussions.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link to="/contact" className="cmn-btn gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Send a Message</span>
                  </Link>

                  {profileData.email && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-brand" />
                          <span>Email copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-muted-foreground" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {profileData.phone && (
                  <p className="pt-1 font-mono text-xs text-muted-foreground">
                    {profileData.location} · {profileData.phone}
                  </p>
                )}
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-border bg-background p-4 transition-all duration-200 hover:border-foreground/30 hover:bg-secondary/50"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">
                              {social.name}
                            </p>
                            <p className="truncate font-mono text-[11px] text-muted-foreground">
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
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Portfolio;
