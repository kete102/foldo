import { cn } from "@foldo/ui/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "full" | "symbol";
  href?: string;
};

function Logo({ className, variant = "full", href = "/" }: LogoProps) {
  return (
    <a
      href={href}
      aria-label="Foldo — Home"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      {variant === "full" ? (
        <>
          <img
            width={104}
            height={32}
            alt=""
            src="/brand/logo.svg"
            className="h-8 w-auto dark:hidden"
          />

          <img
            width={104}
            height={32}
            alt=""
            src="/brand/logo-dark.svg"
            className="hidden h-8 w-auto dark:block"
          />
        </>
      ) : (
        <img
          width={32}
          height={32}
          alt=""
          src="/brand/isotype.svg"
          className="size-8"
        />
      )}
    </a>
  );
}

export { Logo };
