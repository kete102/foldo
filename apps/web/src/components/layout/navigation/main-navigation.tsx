import { mainNavigation } from "@/config/navigation";

function MainNavigation() {
  return (
    <nav aria-label="Main navigation" className="flex items-center gap-6 sm:gap-10">
      {mainNavigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="
            rounded-sm py-3
            text-sm
            font-medium
            text-foreground
            transition-colors
            hover:text-primary
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-ring
          "
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export { MainNavigation };
