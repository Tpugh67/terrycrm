import Link from "next/link";
import {
  Workflow, Rocket, DollarSign, Timer, TrendingUp as GrowthIcon,
  MailPlus, ClipboardList, Target, MessageSquareText,
  Building, ShieldCheck as TrustShield, CloudCog, CalendarClock, Tag,
} from "lucide-react";
import {
  HeroSection,
  HeroVisual,
  DashboardPreview,
  FeatureGrid,
  AISection,
  TrustSection,
  PricingSection,
  TestimonialsSection,
  CTASection,
} from "../../components/marketing";

export default function HomePage() {
  return (
    <>

      <HeroSection
        eyebrow="Solo plan · free for 14 days, then $29/month"
        title="A CRM for solo sellers who live on follow-ups."
        description="PipeDesk keeps your leads, deal stages, and next follow-ups in one place, with an AI assistant on every deal to help you write the next message."
        primaryCta={{ label: "Start your 14-day free trial", href: "/login?mode=signup&plan=solo" }}
        note={
          <>
            Then $29/month. Card required at signup; you aren&apos;t charged until your trial ends. Cancel anytime.{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>
          </>
        }
        visual={
          <HeroVisual
            variant="pipeline-cards"
            overlay
            pipelineCards={[
              { title: "Oak Street Duplex", amount: "$18,400", stage: "Offer made" },
              { title: "Maple Ave Listing", amount: "$9,200", stage: "Contacted" },
              { title: "Riverside Policy", amount: "$4,750", stage: "Closed won" },
            ]}
          />
        }
      />

      <DashboardPreview
        eyebrow="See it before you read about it"
        title="Your whole pipeline, one screen"
        description="Every deal, every stage, every follow-up — organized the way your industry actually works."
      />

      {/* "Why PipeDesk" — outcome-level, answers "why not a generic CRM"
          before the deeper feature/AI/industry sections make the case in
          detail. Intentionally lighter than a full feature grid: no
          descriptions, no screenshots — five plain reasons, not a pitch. */}
      <FeatureGrid
        title="Why PipeDesk instead of a generic CRM"
        description="Not more features. The right ones, built for how you actually sell."
        columns={4}
        features={[
          { icon: Workflow, headline: "A pipeline built for how you sell", description: "A customizable sales pipeline that matches how you sell, not a generic funnel forced onto your business." },
          { icon: Rocket, headline: "Simple onboarding", description: "Pick your industry, and your pipeline is ready — no configuration required." },
          { icon: DollarSign, headline: "Affordable pricing", description: "Solo is $29/month after a 14-day free trial. No setup fees." },
          { icon: Timer, headline: "Fast setup", description: "Import your contacts and start working deals the same day you sign up." },
        ]}
      />

      <AISection
        title="An AI assistant that actually knows the deal"
        description="Built into every deal card — grounded in that deal's real notes and numbers, not generic prompts."
        capabilities={[
          { icon: MailPlus, label: "Draft a follow-up email", description: "Written from the deal's actual stage and history." },
          { icon: Target, label: "Suggest the next action", description: "One clear, specific next step — not a generic checklist." },
          { icon: ClipboardList, label: "Summarize a deal in seconds", description: "Status, key numbers, and risks in four bullet points." },
          { icon: GrowthIcon, label: "Estimate close probability", description: "An honest read on the deal's odds, with reasoning." },
          { icon: MessageSquareText, label: "Prep for objections", description: "The most likely pushback, and how to answer it." },
        ]}
      />

      {/* Trust, without fabricated proof — every point here is true today,
          not aspirational. Sits right before Pricing, so confidence is
          established immediately before the visitor is asked to commit. */}
      <TrustSection
        points={[
          { icon: Building, label: "Built for growing businesses" },
          { icon: TrustShield, label: "Industry-specific workflows" },
          { icon: Tag, label: "Transparent pricing" },
          { icon: CalendarClock, label: "14-day free trial" },
          { icon: CloudCog, label: "Cloud-based, work from anywhere" },
        ]}
      />

      <PricingSection
        title="Simple pricing"
        description="Start with Solo: free for 14 days, then $29/month. Team and Business plans are coming soon."
        plans={[
          {
            name: "Solo",
            price: "$29",
            period: "/month",
            description: "For one person running their own pipeline.",
            features: ["1 user", "Unlimited deals", "Follow-up reminders", "AI deal assistant", "CSV import/export"],
            cta: { label: "Start your 14-day free trial", href: "/login?mode=signup&plan=solo" },
            highlighted: true,
            badge: "14 days free",
          },
          {
            name: "Team",
            price: "$79",
            period: "/month",
            description: "Multi-user accounts for small teams. Coming soon.",
            features: ["Up to 5 users (in development)", "Everything in Solo"],
            cta: { label: "Join the waitlist", href: "mailto:hello@pipedesk.app?subject=Team%20Plan%20Waitlist" },
          },
          {
            name: "Business",
            price: "$149",
            period: "/month",
            description: "Larger multi-user accounts. Coming soon.",
            features: ["Up to 15 users (in development)", "Everything in Team"],
            cta: { label: "Join the waitlist", href: "mailto:hello@pipedesk.app?subject=Business%20Plan%20Waitlist" },
          },
        ]}
      />

      {/* Renders nothing until real customer testimonials exist — kept in
          the page structure per the no-fabrication policy, so real quotes
          can be added later with zero layout change. */}
      <TestimonialsSection testimonials={[]} />

      <CTASection
        eyebrow="Ready when you are"
        title="Start your 14-day free trial"
        description="Then $29/month. You aren't charged until your trial ends. Cancel anytime."
        primaryCta={{ label: "Start your 14-day free trial", href: "/login?mode=signup&plan=solo" }}
        note={<Link href="/privacy" className="underline">Privacy Policy</Link>}
      />
    </>
  );
}
