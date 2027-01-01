import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { proposedPricing as prices } from "@/config/pricing";

const freeFeatures = [
  "No account needed for basic tools",
  "Unlimited basic tasks on your device",
  `${prices.freeDailyLimit} on the server, up to ${prices.freeFileSize} per file`,
];

const proFeatures = [
  `Server uploads up to ${prices.proFileSize} per file`,
  `${prices.storage} of cloud storage`,
  "Batch processing and text recognition",
  "Document history and saved versions",
];

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Plans() {
  const [annual, setAnnual] = useState(false);
  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="scroll-mt-header bg-brand-warm-white py-16 md:py-24 dark:bg-secondary"
    >
      <Container size="content">
        <div className="text-center">
          <h2 id="plans-title" className="text-4xl font-bold tracking-tight sm:text-5xl">
            Plans for everyday paperwork
          </h2>
          <p className="mt-4 text-muted-foreground">{prices.disclaimer}</p>
          <fieldset className="mt-7 inline-flex rounded-full border border-border bg-background p-1 [@media(scripting:none)]:hidden">
            <legend className="sr-only">Pro billing period</legend>
            {["Monthly", "Yearly"].map((label) => (
              <label
                key={label}
                className="cursor-pointer rounded-full px-5 py-2 text-sm font-medium has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  name="billing"
                  className="sr-only"
                  checked={annual === (label === "Yearly")}
                  onChange={() => setAnnual(label === "Yearly")}
                />
                {label}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="mt-9 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background shadow-sm md:grid-cols-2 md:divide-x md:divide-y-0">
          <article className="p-6 sm:p-10">
            <h3 className="text-2xl font-bold">Free</h3>
            <p className="mt-2">For the occasional form or receipt.</p>
            <p className="mt-8 text-5xl font-bold tracking-tight">€0</p>
            <p className="mt-2 text-sm text-muted-foreground">No subscription required</p>
            <Features items={freeFeatures} />
          </article>
          <article className="relative p-6 sm:p-10">
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 rounded-bl-lg border-24 border-coral-200 border-t-coral-500 border-r-coral-500"
            />
            <h3 className="text-2xl font-bold">Pro</h3>
            <p className="mt-2">For larger files and recurring work.</p>
            <div aria-live="polite" aria-atomic="true">
              <p className="mt-8">
                <strong className="text-5xl tracking-tight">
                  {annual ? prices.yearlyEquivalent : prices.monthly}
                </strong>{" "}
                / month
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {annual
                  ? `${prices.yearly} billed yearly · Save 33%`
                  : `Billed monthly or ${prices.yearly} per year`}
              </p>
            </div>
            <p className="mt-6 font-semibold">Everything in Free, plus:</p>
            <Features items={proFeatures} />
          </article>
        </div>
        <div className="mt-8 text-center">
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            Compare all features <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
