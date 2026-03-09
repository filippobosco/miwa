type BadgeVariant = "new" | "sale" | "out" | "default";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const styles: Record<BadgeVariant, string> = {
  new: "bg-dark text-white",
  sale: "bg-accent text-dark",
  out: "bg-muted/20 text-muted",
  default: "bg-white text-dark border border-dark/10",
};

export default function Badge({ label, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wide ${styles[variant]}`}
    >
      {label}
    </span>
  );
}
