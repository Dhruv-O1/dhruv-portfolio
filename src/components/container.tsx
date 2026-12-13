import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}

/** Small mono label used above headings, e.g. "01 — Selected work". */
export function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase", className)}
      {...props}
    />
  );
}

export function Section({
  id,
  index,
  label,
  title,
  children,
  className,
}: {
  id: string;
  index: string;
  label: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("scroll-mt-20 py-16 sm:py-24", className)}>
      <Container>
        <div className="grid gap-8 border-t border-foreground pt-6 md:grid-cols-[12rem_1fr] md:gap-12">
          <Eyebrow>
            <span className="text-accent">{index}</span> — {label}
          </Eyebrow>
          <div>
            {title ? (
              <h2 id={`${id}-heading`} className="mb-10 font-heading text-3xl leading-tight sm:text-4xl">
                {title}
              </h2>
            ) : (
              <h2 id={`${id}-heading`} className="sr-only">
                {label}
              </h2>
            )}
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
