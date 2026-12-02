import * as React from "react";
import { cn } from "../../lib/utils";

type Variant = "default" | "outline" | "ghost";
type Size = "sm" | "default" | "lg" | "xl" | "xxl" | "icon";

const BASE_CLASSES = [
  "relative inline-flex items-center justify-center cursor-pointer gap-2",
  "whitespace-nowrap font-bold tracking-[0.12em] uppercase",
  "transition-all duration-300",
  "disabled:pointer-events-none disabled:opacity-50",
  "outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  "rounded-full border overflow-hidden",
].join(" ");

const VARIANT_CLASSES: Record<Variant, string> = {
  default: [
    "border-white/25 text-white",
    "shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_1px_rgba(0,0,0,0.3)]",
    "hover:border-white/45 hover:shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_24px_rgba(255,255,255,0.12)]",
    "hover:scale-[1.02]",
  ].join(" "),
  outline: [
    "border-white/10 text-white/80",
    "shadow-[0_0_12px_rgba(255,255,255,0.03),inset_0_1px_1px_rgba(255,255,255,0.05)]",
    "hover:border-white/20 hover:text-white hover:scale-[1.02]",
  ].join(" "),
  ghost: "border-transparent text-muted hover:text-white hover:border-white/10",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "h-9 px-5 text-[10px] rounded-full",
  default: "h-11 px-7 text-[11px] rounded-full",
  lg: "h-13 px-10 text-sm rounded-full",
  xl: "h-14 px-10 sm:px-12 text-sm rounded-full",
  xxl: "h-auto py-5 px-14 text-base rounded-[36px]",
  icon: "h-11 w-11 text-sm rounded-full",
};

export function liquidbuttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: React.ReactNode;
};

type ButtonVariantProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type LiquidButtonProps = ButtonVariantProps | AnchorVariantProps;

function LiquidGlassChrome({ variant }: { variant: Variant }) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit]",
          "bg-gradient-to-b from-white/5 to-transparent",
          "backdrop-blur-[18px] backdrop-saturate-[180%]",
          "[box-shadow:inset_1px_1px_1px_rgba(255,255,255,0.1),inset_-1px_-1px_1px_rgba(0,0,0,0.2)]",
          variant === "default" && "bg-white/12"
        )}
      />
      {variant === "default" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.22),transparent_65%)]"
        />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-[inherit] bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
    </>
  );
}

export function LiquidButton(props: LiquidButtonProps) {
  const { variant = "default", size = "default", className, children } = props;
  const classes = liquidbuttonVariants({ variant, size, className });

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a className={classes} {...anchorProps}>
        <LiquidGlassChrome variant={variant} />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonProps } = props as ButtonVariantProps;
  return (
    <button className={classes} {...buttonProps}>
      <LiquidGlassChrome variant={variant} />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

export function GlassFilter() {
  return (
    <svg
      aria-hidden
      focusable="false"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="container-glass" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.06 0.06" numOctaves="1" seed="2" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.5" result="blur-noise" />
          <feDisplacementMap in="SourceGraphic" in2="blur-noise" scale="14" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="0.6" result="final" />
          <feComposite in="final" in2="final" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}
