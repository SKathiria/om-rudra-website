import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors";
  const styles =
    variant === "primary"
      ? "bg-brass-500 text-navy-950 hover:bg-brass-300"
      : "border border-brass-500 text-brass-500 hover:bg-brass-500 hover:text-navy-950";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}