import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  educationList,
  experienceList,
  profileData,
  skillCategories,
} from "@/data/portfolioData";

const About = () => {
  useEffect(() => {
    document.title = `About — ${profileData.name}`;
  }, []);

  return (
    <div className="editorial-container py-12 sm:py-20">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <header className="space-y-3 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-brand">About Me</span>
            <span className="text-border">•</span>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {profileData.location}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground">
            {profileData.name}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {profileData.role} — {profileData.stackHeadline}
          </p>
        </header>

        {/* Portrait */}
        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-card p-2.5 sm:p-3">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
              <img
                src={profileData.avatar}
                alt={profileData.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </Reveal>

        {/* Bio */}
        <Reveal className="mt-12 space-y-5 text-base leading-relaxed text-foreground/85">
          {profileData.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </Reveal>

        {/* Experience */}
        <Reveal className="mt-14 pt-10 border-t border-border">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground mb-6">
            Experience
          </h2>
          <div className="space-y-4">
            {experienceList.map((exp, index) => (
              <div
                key={`${exp.company}-${index}`}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-brand">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {exp.company}
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>
                    </div>
                  </div>
                  {exp.duration && (
                    <span className="font-mono text-xs text-muted-foreground self-start">
                      {exp.duration}
                    </span>
                  )}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground pl-1">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Education & Certifications */}
        <Reveal className="mt-14 pt-10 border-t border-border">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground mb-6">
            Education & Certifications
          </h2>
          <div className="space-y-3">
            {educationList.map((edu, index) => {
              const Icon = edu.type === "Education" ? GraduationCap : Award;
              return (
                <div
                  key={index}
                  className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-medium text-foreground text-sm sm:text-base">
                        {edu.degree}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground self-start sm:self-center">
                    {edu.duration}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Skills */}
        <Reveal className="mt-14 pt-10 border-t border-border">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground mb-6">
            Skills
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-secondary/70 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Navigation CTA */}
        <Reveal className="mt-14 flex flex-wrap items-center gap-3 pt-10 border-t border-border">
          <Link to="/portfolio" className="cmn-btn gap-2">
            <span>View Full Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Browse Articles
          </Link>
        </Reveal>
      </div>
    </div>
  );
};

export default About;
