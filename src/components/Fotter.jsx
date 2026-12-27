import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profileData, socialLinks } from "@/data/portfolioData";

const footerNav = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Fotter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border bg-background">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="inline-flex items-baseline gap-0.5 font-serif text-2xl font-semibold tracking-tight text-foreground"
            >
              <span>{profileData.brandName}</span>
              <span className="text-brand">.</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Personal blog and portfolio of {profileData.name}. Writing about
              web development, full-stack engineering, and continuous learning.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-foreground/80 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Connect
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-brand"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
                      <span>{social.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Fotter;
