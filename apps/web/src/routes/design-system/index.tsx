import { createFileRoute, notFound } from "@tanstack/react-router";
import { DesignSystem } from "@/components/design-system/design-system";

export const Route = createFileRoute("/design-system/")({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Design System | foldo" },
      {
        name: "description",
        content: "Foldo's design system",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: RouteComponent,
  beforeLoad: () => {
    if (import.meta.env.PROD) throw notFound();
  },
});

function RouteComponent() {
  return <DesignSystem />;
}
