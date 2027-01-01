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
          PDF tools coming soon
        </h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {tools
            .filter((tool) => tool.status === "planned")
            .map((tool) => {
              const Icon = icons[tool.id] ?? FileText;
              return (
                <li key={tool.id}>
                  <a
                    href={getToolHref(tool.slug)}
                    className="group flex h-full items-start gap-4 border-t border-border py-7 transition-colors hover:border-primary focus-visible:outline-ring motion-reduce:transition-none"
                  >
                    <div
                      className="relative mt-1 flex h-14 w-11 shrink-0 -rotate-6 items-center justify-center rounded-md bg-coral-100 text-coral-800 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-3 motion-safe:group-focus-visible:rotate-3"
                      aria-hidden="true"
                    >
                      <span className="absolute top-0 right-0 border-6 border-coral-300 border-t-background border-r-background" />
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold group-hover:text-primary group-focus-visible:text-primary">
                        {tool.label}
                      </h3>
                      <p className="mt-1 text-muted-foreground">{tool.description}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className="mt-1 ml-auto shrink-0 text-muted-foreground group-hover:text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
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
