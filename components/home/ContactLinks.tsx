import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { site, socialLinks } from "@/content/site";
import { cn } from "@/lib/cn";

interface MethodProps {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
  tone?: "accent" | "wa";
  external?: boolean;
}

/** One contact method: icon, label and value in a single, fully clickable row. */
function Method({ href, label, value, icon, tone = "accent", external = false }: MethodProps) {
  const wa = tone === "wa";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group bg-surface border-line shadow-card flex min-h-[4.5rem] items-center gap-4 rounded-lg border p-4 no-underline transition-[border-color,background-color,transform,box-shadow] duration-[180ms] ease-[var(--mo-ease-out)] hover:bg-raised active:translate-y-px",
        wa ? "hover:border-wa-line" : "hover:border-accent-line",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-md transition-transform duration-[180ms] ease-[var(--mo-ease-out)] group-hover:scale-[1.06]",
          wa ? "bg-wa-soft text-wa" : "bg-accent-soft text-accent",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="text-subtle block font-mono text-xs tracking-wider uppercase">{label}</span>
        <span className="text-fg mt-0.5 block font-medium [overflow-wrap:anywhere]">{value}</span>
      </span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

/** Email, phone call and WhatsApp, plus professional links. Shared by the homepage and About page. */
export function ContactLinks() {
  return (
    <>
      <div className="mt-7 grid max-w-5xl grid-cols-1 gap-3 lg:grid-cols-[1.4fr_1fr_1fr]">
        <Method
          href={`mailto:${site.email}`}
          label="Email"
          value={site.email}
          icon={<Mail className="size-5" strokeWidth={1.75} />}
        />
        <Method
          href={site.phoneHref}
          label="Call"
          value={site.phone}
          icon={<Phone className="size-5" strokeWidth={1.75} />}
        />
        <Method
          href={site.whatsappHref}
          label="WhatsApp"
          value="Send a message"
          tone="wa"
          external
          icon={<MessageCircle className="size-5" strokeWidth={1.75} />}
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-3 max-sm:[&>a]:flex-1">
        {socialLinks.map((link) => (
          <ButtonLink key={link.href} href={link.href} variant="secondary">
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </>
  );
}
