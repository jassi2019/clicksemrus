import { SITE, WORK } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import WorkGrid from "@/components/WorkGrid";

export const metadata = pageMeta({
  title: "Our Work | Live Client Projects | Digital Marketing Agency India",
  description: `See how ${SITE.name} grows brands across India: websites, ad creatives and reels that you can open and check for yourself.`,
  path: "/case-studies",
  keywords: ["digital marketing case studies delhi", "marketing agency portfolio", "website design portfolio delhi ncr"],
});

export default function CaseStudies() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Our Work", path: "/case-studies" }])} />
      <section className="container-x pt-16 md:pt-24 pb-10 max-w-3xl">
        <p className="eyebrow">Our work</p>
        <h1 className="font-display text-4xl md:text-6xl font-bold mt-3">Work we&apos;re proud of</h1>
        <p className="text-muted text-lg mt-5">Websites, ad creatives and reels for businesses across Delhi NCR. Client names are shortened on request; full decks are shared on a call.</p>
      </section>
      <section className="container-x pb-16">
        <WorkGrid items={WORK} />
      </section>

      <CTA title="Want work like this for your brand?" sub="Book a free strategy call. We will show you the exact playbook for your industry." />
    </>
  );
}
