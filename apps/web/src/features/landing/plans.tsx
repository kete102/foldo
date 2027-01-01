import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { proposedPricing as prices } from "@/config/pricing";

const planCard =
  "relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-plan hover:bg-accent hover:shadow-plan-hover motion-safe:transition-[background-color,box-shadow] motion-safe:duration-(--duration-slow) motion-safe:ease-in-out sm:p-10";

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

type BillingToggleProps = {
  annual: boolean;
  onChange: (annual: boolean) => void;
};

function BillingToggle({ annual, onChange }: BillingToggleProps) {
  return (
    <fieldset className="mx-auto mt-7 w-fit rounded-full border border-border bg-background p-1 [@media(scripting:none)]:hidden">
      <legend className="sr-only">Pro billing period</legend>
      <div className="relative grid grid-cols-2">
        <span
          aria-hidden="true"
          data-annual={annual}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-foreground data-[annual=true]:translate-x-full motion-safe:transition-transform motion-safe:duration-(--duration-slow) motion-safe:ease-emphasized"
        />
        {[false, true].map((yearly) => (
          <label
            key={yearly ? "yearly" : "monthly"}
            className="relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-safe:transition-colors motion-safe:duration-(--duration-normal)"
          >
            <input
              type="radio"
              name="billing"
              className="sr-only"
              checked={annual === yearly}
              onChange={() => onChange(yearly)}
            />
            {yearly ? "Yearly" : "Monthly"}
          </label>
        ))}
      </div>
    </fieldset>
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
            Simple plans. Your way.
          </h2>
          <p className="mt-4 text-muted-foreground">Start for free. Upgrade when you need more.</p>
          <BillingToggle annual={annual} onChange={setAnnual} />
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-2 md:gap-8">
          <article className={planCard}>
            <h3 className="text-2xl font-bold">Free</h3>
            <p className="mt-2">For everyday essentials.</p>
            <p className="mt-8 text-5xl font-bold tracking-tight">€0</p>
            <p className="mt-2 text-sm text-muted-foreground">No subscription required</p>
            <Features items={freeFeatures} />
          </article>
          <article className={planCard}>
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 rounded-bl-lg border-24 border-coral-200 border-t-coral-500 border-r-coral-500"
            />
            <h3 className="text-2xl font-bold">Pro</h3>
            <p className="mt-2">For people who work with documents every day.</p>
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
        <p className="mt-5 text-center text-sm text-muted-foreground">{prices.disclaimer}</p>
        <div className="mt-5 text-center">
          <a
            href="/pricing"
            className="group inline-flex items-center gap-2 font-semibold text-primary"
          >
            <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-(--duration-slow) motion-safe:after:ease-in-out">
              Find the right plan for you
            </span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-(--duration-slow) motion-safe:ease-in-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}
