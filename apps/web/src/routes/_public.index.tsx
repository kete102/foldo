import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/features/landing/hero";
import { Plans } from "@/features/landing/plans";
import { ToolPreview } from "@/features/landing/tool-preview";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://foldo.es/" }],
    meta: [
      { title: "Foldo — PDF tools for everyday documents" },
      {
        name: "description",
        content:
          "Preview Foldo’s upcoming tools for merging, splitting and converting PDFs, and explore our proposed Free and Pro plans.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ToolPreview />
      <Plans />
    </>
  );
}
