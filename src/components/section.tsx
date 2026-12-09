import { cn } from "@/lib/utils";

// Shared wrapper so every section has the same spacing and heading style.
export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-14 sm:py-20", className)}>
      <p className="text-primary mb-2 font-mono text-xs tracking-widest uppercase">{eyebrow}</p>
      <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}
