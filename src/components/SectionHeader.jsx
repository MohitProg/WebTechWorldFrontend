import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const SectionHeader = ({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6 mb-10 ${className}`}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-brand transition-colors whitespace-nowrap"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;
