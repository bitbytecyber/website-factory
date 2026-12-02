import type { ReactNode } from "react";

/** Keeps hyphenated compounds ("multi-agent") on one line in display headings. */
export function keepCompoundsTogether(title: ReactNode): ReactNode {
  if (typeof title !== "string") return title;
  return title.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
