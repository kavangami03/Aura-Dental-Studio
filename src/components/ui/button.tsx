import Link from "next/link";
import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * One button system for links and buttons. Every size is ≥44px tall (touch target).
 *
 * Anatomy: a split two-tone block. A label block (.btn-face) and a separate icon square
 * (.btn-knob) sit side by side with a small gap. Hover craft lives in globals.css (.btn):
 * the parts join, a fill rises up the label block, the label rolls to a fresh copy, the icon
 * slides through and both parts swap colours. Colours come from CSS variables set per
 * variant, so the same button adapts inside .theme-dark / .theme-brand sections.
 * Any icon passed as a child moves into the icon square; without one, an arrow is used.
 */
export const buttonVariants = cva(
  "btn inline-flex justify-center font-semibold whitespace-nowrap active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 max-bp576:whitespace-normal",
  {
    variants: {
      variant: {
        primary: "",
        secondary: "[--face-bg:var(--color-ink)] [--face-ink:var(--color-canvas)]",
        outline:
          "[--face-bg:transparent] [--face-ink-h:var(--color-on-primary)] [--face-ink:var(--color-ink)] [--face-line:var(--color-line-strong)] [--fx-fill:var(--color-primary)] [--knob-bg-h:var(--color-accent)] [--knob-bg:var(--color-primary)] [--knob-ink-h:#ffffff] [--knob-ink:var(--color-on-primary)]",
        ghost: "btn-plain items-center gap-2 rounded-btn px-5 text-ink hover:bg-surface-2",
        link: "btn-plain items-center gap-2 text-link underline-offset-4 hover:underline",
      },
      size: {
        sm: "btn-sm min-h-11 text-small",
        md: "btn-md min-h-12 text-body leading-tight",
        lg: "btn-lg min-h-14 text-lead leading-tight",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Splits children into the label (text) and the first icon element (moved into the knob). */
function splitChildren(children: ReactNode) {
  const label: ReactNode[] = [];
  let icon: ReactNode = null;
  for (const c of Children.toArray(children)) {
    if (isValidElement(c) && typeof c.type !== "string") icon ??= c;
    else label.push(c);
  }
  return { label, icon };
}

/**
 * The inside of a button: label block + icon square. Use it directly when the "button" is a <span>
 * inside a larger link (e.g. a card CTA): give the card the class `btn-host` so hovering the
 * card animates the button.
 */
export function ButtonInner({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  const split = splitChildren(children);
  const glyph = icon ?? split.icon ?? <ArrowRight aria-hidden />;
  return (
    <>
      <span className="btn-face">
        <span className="btn-roll">
          <span>{split.label}</span>
          <span aria-hidden>{split.label}</span>
        </span>
      </span>
      <span className="btn-knob" aria-hidden>
        <span className="btn-glyph">{glyph}</span>
        <span className="btn-glyph">{glyph}</span>
      </span>
    </>
  );
}

type Variants = VariantProps<typeof buttonVariants>;
type Extra = { icon?: ReactNode };
type LinkButtonProps = Variants & Extra & ComponentProps<typeof Link>;
type NativeButtonProps = Variants & Extra & ComponentProps<"button"> & { href?: never };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const plain = props.variant === "link" || props.variant === "ghost";
  const inner = (children: ReactNode, icon?: ReactNode) =>
    plain ? children : <ButtonInner icon={icon}>{children}</ButtonInner>;

  if (props.href !== undefined) {
    const { variant, size, className, children, icon, ...rest } = props as LinkButtonProps;
    return (
      <Link className={cn(buttonVariants({ variant, size }), className)} {...rest}>
        {inner(children, icon)}
      </Link>
    );
  }
  const {
    variant,
    size,
    className,
    children,
    icon,
    type = "button",
    ...rest
  } = props as NativeButtonProps;
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...rest}>
      {inner(children, icon)}
    </button>
  );
}
