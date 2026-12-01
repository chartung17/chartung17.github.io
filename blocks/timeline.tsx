import { classNameField, useParts, withIcon, withKeywords, withParts } from "@goodfellow-cms/react";
import type { ComponentConfig } from "@puckeditor/core";

interface TimelineEntry {
  title: string;
  organization: string;
  place: string;
  dates: string;
  details: string;
}

export interface TimelineProps {
  entries: TimelineEntry[];
  className: string;
}

/** Education or work history: one entry per role or degree, newest first, with optional details as bullet points. */
const timeline: ComponentConfig<TimelineProps> = {
  label: "Timeline",
  fields: {
    entries: {
      type: "array",
      label: "Entries",
      arrayFields: {
        title: { type: "text", label: "Role or degree" },
        organization: { type: "text", label: "Organization" },
        place: { type: "text", label: "Place" },
        dates: { type: "text", label: "Dates" },
        details: { type: "textarea", label: "Details (one per line)" },
      },
      defaultItemProps: { title: "Role", organization: "Organization", place: "", dates: "", details: "" },
      getItemSummary: (entry) => [entry.title, entry.organization].filter(Boolean).join(", ") || "Entry",
    },
    className: classNameField,
  },
  defaultProps: { entries: [], className: "" },
  render: ({ entries, className }) => {
    const part = useParts();
    return (
      <ol className={part("gf-timeline", "relative border-l border-border", className)}>
        {entries.map((entry, index) => {
          const details = entry.details
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean);
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: entries have no ids of their own
            <li key={index} className={part("gf-timeline-entry", "relative pb-10 pl-8 last:pb-0")}>
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[5px] size-[9px] rotate-45 bg-secondary"
              />
              {entry.dates && (
                <p className={part("gf-timeline-dates", "text-sm tracking-wide text-muted-foreground uppercase")}>
                  {entry.dates}
                </p>
              )}
              <h3 className={part("gf-timeline-title", "mt-1 font-heading text-2xl font-semibold leading-tight")}>
                {entry.title}
              </h3>
              {(entry.organization || entry.place) && (
                <p className={part("gf-timeline-organization", "mt-1 text-lg")}>
                  {entry.organization}
                  {entry.organization && entry.place && <span className="text-muted-foreground"> · </span>}
                  {entry.place && <span className="text-muted-foreground">{entry.place}</span>}
                </p>
              )}
              {details.length > 0 && (
                <ul className={part("gf-timeline-details", "mt-3 list-disc space-y-1 pl-5 text-muted-foreground")}>
                  {details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    );
  },
};

export const Timeline = withKeywords(
  withIcon(
    withParts(timeline, {
      "gf-timeline": "Timeline",
      "gf-timeline-entry": "Entry",
      "gf-timeline-dates": "Dates",
      "gf-timeline-title": "Role or degree",
      "gf-timeline-organization": "Organization",
      "gf-timeline-details": "Details",
    }),
    [
      ["path", { d: "M3 12h18" }],
      ["path", { d: "M3 6h18" }],
      ["path", { d: "M3 18h18" }],
    ],
  ),
  ["resume", "experience", "education", "history", "cv"],
);
