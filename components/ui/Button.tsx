import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { isExternal, isProtocolLink } from "@/lib/links";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md border font-semibold no-underline transition-[background-color,border-color,color,transform] duration-[180ms] ease-[var(--mo-ease-out)] cursor-pointer active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong border-transparent",
  secondary: "border-line-strong text-fg hover:bg-raised bg-transparent",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-[1.15rem] py-2.5 text-[0.9375rem]",
  sm: "min-h-9 px-3.5 py-2 text-sm",
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow (primary calls to action). */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

/** A link styled as a button. Internal links use next/link; external links open in a new tab. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
}: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-[180ms] ease-[var(--mo-ease-out)] group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" strokeWidth={2} /> : null}
    </>
  );
  const cls = classes(variant, size, className);

  if (isExternal(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (isProtocolLink(href) || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  return <button type={type} className={classes(variant, size, className)} {...rest} />;
}
