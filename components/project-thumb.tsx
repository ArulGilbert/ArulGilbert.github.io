import Image from "next/image";
import type { Project } from "@/content/site-data";

// Renders project.thumbnail if one's been added; otherwise falls back to a
// terminal-style placeholder built from the project's own stack — no
// external image required to look intentional.
export function ProjectThumb({
  project,
  className = "aspect-[16/10]",
}: {
  project: Project;
  className?: string;
}) {
  if (project.thumbnail) {
    return (
      <div className={`relative w-full overflow-hidden ${className}`}>
        <Image src={project.thumbnail} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
    );
  }

  const lines = [
    `$ init ${project.slug}`,
    `> stack: ${project.stack.slice(0, 2).join(", ")}`,
    `> status: shipped`,
  ];

  return (
    <div className={`terminal-thumb flex w-full flex-col justify-center gap-1.5 px-4 py-3 text-[11px] leading-relaxed ${className}`}>
      {lines.map((l, i) => (
        <p key={i} className="truncate opacity-90">
          {l}
          {i === lines.length - 1 && <span className="terminal-caret" aria-hidden />}
        </p>
      ))}
    </div>
  );
}
