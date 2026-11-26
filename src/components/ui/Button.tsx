import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowIcon } from "./Icons";

type Variant = "solid" | "ghost";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** Visible label. */
  children: string;
  /** Text revealed by the hover "roll" animation. Defaults to the label. */
  hoverLabel?: string;
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  magnetic?: boolean;
  icon?: ReactNode;
};

/** Pill link with a rolling text hover. Rendered as a plain <a> so it works without JavaScript. */
export function ButtonLink({
  href,
  children,
  hoverLabel,
  variant = "solid",
  size = "md",
  arrow = false,
  magnetic = true,
  className = "",
  ...rest
}: ButtonLinkProps) {
  const classes = [
    variant === "solid" ? "btn" : "btn-ghost",
    size === "sm" ? "btn-sm" : "",
    magnetic ? "magnetic" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a href={href} className={classes} {...rest}>
      <RollText label={children} hover={hoverLabel} />
      {arrow && <ArrowIcon />}
    </a>
  );
}

/** Two stacked copies of a label that swap on hover. The second copy is CSS-generated (not read twice). */
export function RollText({ label, hover }: { label: string; hover?: string }) {
  return (
    <span className="roll">
      <span data-t={hover ?? label}>{label}</span>
    </span>
  );
}
