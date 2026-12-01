import { classNameField, cx, SiteLink, templateOnly, useParts, useSite, withIcon, withParts } from "@goodfellow-cms/react";
import type { ComponentConfig } from "@puckeditor/core";

export interface ProjectLinksProps {
  liveLabel: string;
  sourceLabel: string;
  className: string;
}

const buttonBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-6 font-medium whitespace-nowrap transition";

/**
 * On a project's page: buttons to the project itself and to its source code,
 * from the item's `link` and `source` fields. A button whose field is empty is left out.
 */
const projectLinks: ComponentConfig<ProjectLinksProps> = {
  label: "Project links",
  fields: {
    liveLabel: { type: "text", label: "Label for the project's own link" },
    sourceLabel: { type: "text", label: "Label for the source code link" },
    className: classNameField,
  },
  defaultProps: { liveLabel: "Visit the project", sourceLabel: "Source code", className: "" },
  render: ({ liveLabel, sourceLabel, className }) => {
    const { entry } = useSite();
    const part = useParts();
    const fields = (entry?.content.fields ?? {}) as Record<string, unknown>;
    const live = typeof fields.link === "string" ? fields.link : "";
    const source = typeof fields.source === "string" ? fields.source : "";
    if (!entry) {
      return (
        <div className={cx("rounded-md border border-dashed border-border px-3 py-2 text-muted-foreground", className)}>
          Project links: {liveLabel} · {sourceLabel}
        </div>
      );
    }
    if (!live && !source) return <></>;
    return (
      <div className={part("gf-project-links", "flex flex-wrap gap-3", className)}>
        {live && (
          <SiteLink
            href={live}
            className={part("gf-project-links-live", [buttonBase, "bg-primary text-primary-foreground hover:opacity-90"])}
          >
            {liveLabel} <span aria-hidden="true">→</span>
          </SiteLink>
        )}
        {source && (
          <SiteLink
            href={source}
            className={part("gf-project-links-source", [
              buttonBase,
              "border border-current hover:bg-accent hover:text-accent-foreground",
            ])}
          >
            {sourceLabel}
          </SiteLink>
        )}
      </div>
    );
  },
};

export const ProjectLinks = templateOnly(
  withIcon(
    withParts(projectLinks, {
      "gf-project-links": "Buttons",
      "gf-project-links-live": "Project's own link",
      "gf-project-links-source": "Source code link",
    }),
    [
      ["path", { d: "M15 3h6v6" }],
      ["path", { d: "M10 14 21 3" }],
      ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
    ],
  ),
);
