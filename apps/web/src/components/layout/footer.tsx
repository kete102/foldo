import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { getToolHref } from "@/config/tools";
import { tools } from "@/config/tools/registry";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[2fr_3fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Everyday document tools, designed with privacy in mind.
            </p>
          </div>
          <nav aria-label="PDF tools">
            <h2 className="font-semibold">PDF tools</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 text-sm">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <a
                    className="inline-block py-2 hover:text-primary hover:underline"
                    href={getToolHref(tool.slug)}
                  >
                    {tool.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Product" className="flex flex-col items-start text-sm">
            <h2 className="mb-3 text-base font-semibold">Foldo</h2>
            <a className="py-2 hover:text-primary hover:underline" href="/#tools">
              All tools
            </a>
            <a className="py-2 hover:text-primary hover:underline" href="/pricing">
              Compare plans
            </a>
          </nav>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          © {new Date().getUTCFullYear()} Foldo
        </p>
      </Container>
    </footer>
  );
}
