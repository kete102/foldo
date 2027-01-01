import { Button } from "@foldo/ui/components/button";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import "./paper-stack.css";

export function Hero() {
  return (
    <div className="bg-brand-warm-white dark:bg-card">
      <Container className="grid items-center gap-8 py-12 md:grid-cols-2 md:py-20 lg:py-24">
        <div className="text-center md:text-left">
          <h1 className="text-[clamp(2.75rem,7.3vw,6.25rem)] leading-[0.98] font-bold tracking-[-0.06em]">
            Paperwork,
            <br />
            sorted<span className="text-coral-500">.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-sm text-lg leading-relaxed text-neutral-600 md:mx-0 dark:text-neutral-300">
            Bring travel documents together in one PDF, split a contract or turn photos into pages.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <Button
              asChild
              size="lg"
              className="group rounded-full font-semibold shadow-action duration-(--duration-slow) ease-in-out hover:shadow-action-hover"
            >
              <a href="#plans">
                Explore plans
                <ArrowRight
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:duration-(--duration-slow) motion-safe:ease-in-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                />
              </a>
            </Button>
            <Button asChild variant="ghost" className="h-control-lg rounded-full px-4">
              <a href="#tools">Browse tools</a>
            </Button>
          </div>
        </div>
        <div className="paper-stack" aria-hidden="true">
          <img src="/landing/itinerary.svg" alt="" />
          <img src="/landing/ticket.svg" alt="" />
          <img src="/landing/porto.svg" alt="" />
        </div>
      </Container>
    </div>
  );
}
