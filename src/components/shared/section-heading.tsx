import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">{label}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
