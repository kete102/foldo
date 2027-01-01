type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation = [
  {
    label: "Tools",
    href: "/#tools",
  },
  {
    label: "Plans",
    href: "/#plans",
  },
] as const satisfies readonly NavigationItem[];
