import type { ReactNode } from "react";

interface PageShellProps {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** Standard frame for inner pages: same width, spacing and heading style. */
export function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <h1 className="page-title">{title}</h1>
      {intro && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300">
          {intro}
        </p>
      )}
      <div className="mt-10 sm:mt-12">{children}</div>
    </div>
  );
}
