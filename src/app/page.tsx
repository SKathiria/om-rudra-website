import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import HeroScene from "@/components/three/HeroScene";
import ProductShowcase from "@/components/three/ProductShowcase";
import WordReveal from "@/components/ui/WordReveal";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import TiltCard from "@/components/ui/TiltCard";
import PartIcon, { type IconKind } from "@/components/ui/PartIcon";
import PhotoSlot from "@/components/ui/PhotoSlot";

// VERIFY with the company before launch: product list, industries and claims.
const marquee = [
  "Brass valves",
  "HVAC fittings",
  "Refrigeration fittings",
  "Gas pipe fittings",
  "Flare fittings",
  "Air compressor fittings",
  "Braided hose fittings",
  "Turned brass components",
  "Forged brass parts",
];

const categories: { name: string; text: string; icon: IconKind }[] = [
  { name: "Brass valves", text: "Ball valves and flow-control valves for gas and industrial lines.", icon: "valve" },
  { name: "HVAC and refrigeration fittings", text: "Forged brass fittings for cooling and refrigeration systems.", icon: "tee" },
  { name: "Gas pipe fittings", text: "Brass components for gas distribution and appliances.", icon: "nipple" },
  { name: "Flare and tube fittings", text: "Flare and inverted flare connections for tube assemblies.", icon: "flare" },
  { name: "Air compressor fittings", text: "Brass fittings for compressed air systems.", icon: "compressor" },
  { name: "Braided hose and fittings", text: "Flexible hose assemblies with brass end fittings.", icon: "hose" },
];

const industries = [
  "HVAC and refrigeration",
  "Gas systems",
  "Air compressors",
  "Oil and gas sub-assemblies",
  "Hoses and flexible assemblies",
];

const strengths = [
  {
    title: "Everything under one roof",
    text: "Design, manufacturing, sub-assembly and testing handled in-house.",
  },
  {
    title: "Made to your specification",
    text: "Precision turned and forged components built to your drawing or sample.",
  },
  {
    title: "Built for export buyers",
    text: "Packing, documentation and dispatch planned for international shipments.",
  },
];

const steps = ["Enquiry", "Material", "Manufacturing", "Quality check", "Dispatch"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <CursorSpotlight className="overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-linear-to-br from-navy-800/60 via-navy-950 to-navy-950" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1d316633_1px,transparent_1px),linear-gradient(to_bottom,#1d316633_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-brass-500">
                Brass manufacturer · Jamnagar, India
              </p>
            </Reveal>
            <WordReveal
              text="Precision brass components for global buyers"
              highlight={["brass"]}
              className="mt-4 font-display text-5xl font-bold leading-tight tracking-wide text-white md:text-6xl"
            />
            <Reveal delay={0.6}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
                Valves, fittings and brass assemblies for HVAC, refrigeration, gas
                and air systems, manufactured in Jamnagar, the brass hub of India.
              </p>
            </Reveal>
            <Reveal delay={0.75}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/contact">Request a quote</Button>
                <Button href="/products" variant="outline">
                  View products
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-brass-500/20 blur-3xl" />
            <div className="relative z-10">
              <HeroScene />
            </div>
          </div>
        </div>
      </CursorSpotlight>

      {/* Product marquee */}
      <section className="overflow-hidden border-y border-navy-800 bg-navy-900 py-5">
        <div className="flex w-max animate-marquee">
          {[...marquee, ...marquee].map((item, i) => (
            <span
              key={i}
              className="mx-8 flex items-center gap-8 font-display text-2xl font-semibold uppercase tracking-widest text-steel-300"
            >
              {item}
              <span className="text-brass-500">◆</span>
            </span>
          ))}
        </div>
      </section>

      {/* 3D product showcase */}
      <ProductShowcase />

      {/* Product categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Products"
            title="What we manufacture"
            description="Our main product families. The full catalogue will come from the database."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="h-full">
              <TiltCard className="h-full">
                <Link
                  href="/products"
                  className="group bg-blueprint block h-full rounded-lg border border-steel-300 p-6 transition-colors duration-300 hover:border-brass-500"
                >
                  <PartIcon
                    kind={c.icon}
                    className="mb-4 h-24 w-24 text-brass-600 transition-colors duration-300 group-hover:text-brass-500"
                  />
                  <div className="mb-4 h-1 w-10 bg-brass-500 transition-all duration-300 group-hover:w-20" />
                  <h3 className="font-display text-2xl font-semibold tracking-wide text-navy-900">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">{c.text}</p>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-navy-900">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Why Om Rudra Metatech"
              title="Reliable supply, made to specification"
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <p className="font-display text-5xl font-bold text-brass-500">0{i + 1}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-steel-300">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Factory gallery (replace placeholders with real company photos) */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Inside the factory"
            title="Where the parts are made"
            description="Photo placeholders for now. Real photographs from the company will replace them."
          />
        </Reveal>
        <div className="mt-12 grid auto-rows-[12rem] grid-cols-2 gap-4 md:grid-cols-4">
          <Reveal className="col-span-2 row-span-2">
            <PhotoSlot label="Manufacturing floor" alt="Manufacturing floor" className="h-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <PhotoSlot label="CNC turning" alt="CNC turning machines" className="h-full" />
          </Reveal>
          <Reveal delay={0.2}>
            <PhotoSlot label="Forging" alt="Forging and pressing" className="h-full" />
          </Reveal>
          <Reveal delay={0.3} className="col-span-2">
            <PhotoSlot label="Quality inspection" alt="Quality inspection" className="h-full" />
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="bg-steel-100">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <Reveal>
            <SectionHeading align="center" eyebrow="Process" title="From enquiry to dispatch" />
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {steps.map((step, i) => (
              <Reveal key={step} delay={i * 0.1}>
                <li className="rounded-lg bg-white p-6 text-center shadow-sm">
                  <span className="font-display text-3xl font-bold text-brass-600">{i + 1}</span>
                  <p className="mt-2 font-semibold text-navy-900">{step}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-brass-500">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <Reveal>
            <h2 className="max-w-xl font-display text-4xl font-bold tracking-wide text-navy-950">
              Have a drawing or a requirement? Get a quotation.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/contact"
              className="inline-block rounded bg-navy-950 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-navy-800"
            >
              Request a quote
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}