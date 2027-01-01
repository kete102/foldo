import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { proposedPricing as prices } from "@/config/pricing";

export const Route = createFileRoute("/_public/pricing")({
  head: () => ({
    meta: [
      { title: "Compare Free and Pro plans — Foldo" },
      {
        name: "description",
        content:
          "Compare proposed Foldo pricing, PDF file sizes, daily usage, storage and advanced document features.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://foldo.es/pricing" }],
  }),
  component: PricingPage,
});

const comparison = [
  ["Monthly billing", "€0", prices.monthly],
  ["Annual billing", "€0", prices.yearly],
  ["Basic tasks on your device", "Unlimited", "Unlimited"],
  ["Server tasks", prices.freeDailyLimit, "Higher limit, to be confirmed"],
  ["File size per upload", prices.freeFileSize, prices.proFileSize],
  ["Cloud storage", "None", prices.storage],
  ["Advanced tools", "Limited access", "Batch processing, text recognition and saved workflows"],
  ["History and versions", "To be confirmed", "Included"],
];

function PricingPage() {
  return (
    <Container size="content" className="py-12 md:py-20">
      <a href="/#plans" className="inline-flex items-center gap-2 text-sm hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to plans
      </a>
      <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-5xl">Compare Free and Pro</h1>
      <p className="mt-4">{prices.disclaimer}</p>
      <table className="mt-10 w-full table-fixed text-left text-sm sm:text-base">
        <caption className="sr-only">Proposed plan prices and limits</caption>
        <thead className="bg-accent">
          <tr>
            {["Feature", "Free", "Pro"].map((item) => (
              <th key={item} scope="col" className="p-2 sm:p-5">
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map(([feature, free, pro]) => (
            <tr key={feature} className="border-b border-border align-top wrap-anywhere">
              <th scope="row" className="px-2 py-4 font-medium sm:p-5">
                {feature}
              </th>
              <td className="px-2 py-4 sm:p-5">{free}</td>
              <td className="px-2 py-4 sm:p-5">{pro}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-10 text-2xl font-semibold">What counts as a server task?</h2>
      <p className="mt-3 max-w-reading leading-relaxed">
        A server task requires sending a file to Foldo for processing. Tasks that run entirely in
        your browser won’t count toward the daily limit. The size of files your browser can handle
        depends on your device.
      </p>
    </Container>
  );
}
