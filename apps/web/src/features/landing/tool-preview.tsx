import {
  ArrowDownToLine,
  ArrowUpRight,
  FileImage,
  FileText,
  Merge,
  RotateCw,
  Split,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { getToolHref } from "@/config/tools";
import { tools } from "@/config/tools/registry";

const icons: Record<string, typeof Merge> = {
  "merge-pdf": Merge,
  "split-pdf": Split,
  "rotate-pdf": RotateCw,
  "jpg-to-pdf": FileText,
  "pdf-to-jpg": FileImage,
  "compress-pdf": ArrowDownToLine,
};

export function ToolPreview() {
  return (
    <section id="tools" aria-labelledby="tools-title" className="scroll-mt-header py-14 md:py-20">
      <Container>
        <h2 id="tools-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
          What do you need?
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools
            .filter((tool) => tool.status === "planned")
            .map((tool) => {
              const Icon = icons[tool.id] ?? FileText;
              return (
                <li key={tool.id}>
                  <a
                    href={getToolHref(tool.slug)}
                    className="group flex h-full items-start gap-4 rounded-2xl bg-card p-5 shadow-tile hover:shadow-tile-hover focus-visible:outline-2 focus-visible:outline-ring motion-safe:transition-shadow motion-safe:duration-200"
                  >
                    <div
                      className="relative mt-1 flex h-14 w-11 shrink-0 -rotate-6 items-center justify-center rounded-lg bg-coral-100 text-coral-800 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:rotate-0"
                      aria-hidden="true"
                    >
                      <span className="absolute top-0 right-0 border-6 border-coral-300 border-t-card border-r-card" />
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{tool.label}</h3>
                      <p className="mt-1 text-muted-foreground">{tool.description}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className="mt-1 ml-auto shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              );
            })}
        </ul>
      </Container>
    </section>
  );
}
