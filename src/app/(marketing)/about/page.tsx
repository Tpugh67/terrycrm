import { Workflow, Rocket, Users } from "lucide-react";
import { HeroSection, FeatureGrid, CTASection } from "../../../components/marketing";
import { Container, Section } from "../../../components/ui/Container";

// Founder details. Add the photo and profile link here once Terry supplies
// them: put the image in /public (e.g. /public/terry-pugh.jpg) and set
// photoSrc to "/terry-pugh.jpg"; set socialUrl/socialLabel to his profile.
// Nothing renders for a field that is left null, so there are no placeholders.
const FOUNDER = {
  name: "Terry Pugh",
  title: "Founder",
  photoSrc: null as string | null,
  socialUrl: null as string | null,
  socialLabel: "Connect on LinkedIn",
};

// Scoped to what's verifiable: the product and the founder's own account of
// why it exists. No team bios, locations, or usage stats until they're real.
export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="Why we built PipeDesk this way"
        description="Most CRMs make every business fit the same generic pipeline. We built PipeDesk around the opposite idea: your business should shape your tools, not the other way around."
        background="dark"
      />

      <Section background="surface">
        <Container width="narrow">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {FOUNDER.photoSrc && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={FOUNDER.photoSrc}
                alt={FOUNDER.name}
                width={160}
                height={160}
                className="w-40 h-40 rounded-[var(--radius-lg)] object-cover flex-shrink-0"
              />
            )}
            <div>
              <p className="pd-text-caption uppercase tracking-wider mb-3">From the founder</p>
              <h2 className="pd-text-h1 mb-4">Built by someone who needed it</h2>
              <p className="pd-text-body-lg">
                I originally built TerryCRM for my own business, Keystone Acquisitions Group. I needed one place to track
                leads, see where deals stood, and know who to follow up with. As I built it, I realized other independent
                sellers could use it too. That&apos;s how TerryCRM became PipeDesk.
              </p>
              <p className="mt-6 font-semibold">
                {FOUNDER.name}
                <span className="font-normal text-(--color-foreground-muted)"> · {FOUNDER.title}</span>
              </p>
              {FOUNDER.socialUrl && (
                <p className="mt-2 text-sm">
                  <a href={FOUNDER.socialUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {FOUNDER.socialLabel}
                  </a>
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <FeatureGrid
        title="What that means in practice"
        features={[
          {
            icon: Workflow,
            headline: "Flexible from day one",
            description: "Pick a starting template built for your business, then adjust your pipeline to fit how you sell — not a rigid, one-size-fits-all funnel.",
          },
          {
            icon: Rocket,
            headline: "Built to be simple to start",
            description: "Pick your industry and your pipeline is ready. No consultants, no setup calls required to get value on day one.",
          },
          {
            icon: Users,
            headline: "Built for the people doing the work",
            description: "Wholesalers, agents, brokers, reps — PipeDesk is built around how people actually sell in their industry, not how a generic CRM vendor imagines sales works.",
          },
        ]}
        columns={3}
      />

      <CTASection
        title="See it built for your business"
        description="Start your 14-day free trial, then $29/month. You aren't charged until it ends."
        primaryCta={{ label: "Start your 14-day free trial", href: "/login?mode=signup&plan=solo" }}
        secondaryCta={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}
