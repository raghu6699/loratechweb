import Link from "next/link";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const baseClass = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <Link href={href} className={`${baseClass} inline-block ${className}`}>
      {children}
    </Link>
  );
}
