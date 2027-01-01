import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { getToolHref } from "@/config/tools";
import { tools } from "@/config/tools/registry";

export const Route = createFileRoute("/_public/$slug")({
  loader: ({ params }) => {
    const tool = tools.find((item) => item.slug === params.slug && item.status === "planned");
    if (!tool) throw notFound();
    return tool;
  },
  head: ({ loaderData: tool }) =>
    tool
      ? {
          meta: [
            { title: `${tool.label} — Foldo` },
            { name: "description", content: `${tool.description} ${tool.example}` },
            { name: "robots", content: "noindex, nofollow" },
          ],
          links: [{ rel: "canonical", href: `https://foldo.es${getToolHref(tool.slug)}` }],
        }
      : {},
  component: ToolPage,
});

function ToolPage() {
  const tool = Route.useLoaderData();
  return (
    <Container size="reading" className="py-12 md:py-20">
      <a
        href="/#tools"
        className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All PDF tools
      </a>
      <p className="mt-12 font-semibold text-primary">Coming soon</p>
      <h1 className="mt-2 text-5xl font-bold tracking-tight">{tool.label}</h1>
      <p className="mt-4 text-xl">{tool.description}</p>
      <h2 className="mt-12 text-2xl font-semibold">When to use it</h2>
      <p className="mt-3 text-lg leading-relaxed">{tool.example}</p>
      <h2 className="mt-8 text-2xl font-semibold">Before you start</h2>
      <p className="mt-3 text-lg leading-relaxed">{tool.tip}</p>
      <p className="mt-10 border-t border-border pt-6">
        {tool.processing === "local"
          ? "We plan to process these files in your browser, keeping them on your device."
          : "Some compression options may require an upload. We plan to tell you before a file leaves your device."}
      </p>
    </Container>
  );
}
