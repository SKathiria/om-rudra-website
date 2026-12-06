import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { value: "00+", label: "Years in manufacturing" },
  { value: "000+", label: "Products in range" },
  { value: "00+", label: "Countries served" },
  { value: "00,000", label: "Sq. ft. facility" },
];

const categories = [
  { name: "Brass valves", text: "Ball valves and other flow-control valves." },
  { name: "HVAC and refrigeration fittings", text: "Fittings for cooling and refrigeration systems." },
  { name: "Brass pipe fittings", text: "Couplings, adapters, elbows and connectors." },
  { name: "Flare fittings", text: "Flare and inverted flare connections." },
  { name: "Air compressor fittings", text: "Fittings for compressed air systems." },
  { name: "Brass rods and profiles", text: "Rods, billets and extrusion profiles." },
];

const strengths = [
  {
    title: "Built to your specification",
    text: "Send a drawing or a part description and receive a quotation made for your requirement.",
  },
  {
    title: "Quality checks at each stage",
    text: "Material and finished parts are inspected before dispatch. (Replace with verified details.)",
  },
  {
    title: "Export-ready supply",
    text: "Packing, documentation and dispatch planned for international shipments.",
  },
];

const steps = [
  "Enquiry",
  "Material",
  "Manufacturing",
  "Quality check",
  "Dispatch",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-linear-to-br from-navy-800/60 via-navy-950 to-navy-950" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1d316633_1px,transparent_1px),linear-gradient(to_bottom,#1d316633_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-brass-500">
            Brass manufacturer · Jamnagar, India
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight tracking-wide text-white md:text-7xl">
            Precision brass components for global buyers
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
            Valves, fittings and brass sections manufactured in Jamnagar,
            the brass hub of India. Send us your requirement and get a quotation.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Request a quote</Button>
            <Button href="/products" variant="outline">
              View products
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-steel-300 bg-steel-100">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold text-navy-900">{s.value}</p>
              <p className="mt-1 text-sm text-steel-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="Products"
          title="What we manufacture"
          description="Placeholder product groups. The real catalogue will come from the database."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <a
              key={c.name}
              href="/products"
              className="group rounded-lg border border-steel-300 p-6 transition-colors hover:border-brass-500 hover:bg-steel-100"
            >
              <div className="mb-4 h-1 w-10 bg-brass-500 transition-all group-hover:w-16" />
              <h3 className="font-display text-2xl font-semibold tracking-wide text-navy-900">
                {c.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-600">{c.text}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-navy-900">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <SectionHeading
            light
            eyebrow="Why Om Rudra Metatech"
            title="Reliable supply, made to specification"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {strengths.map((s, i) => (
              <div key={s.title}>
                <p className="font-display text-5xl font-bold text-brass-500">
                  0{i + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-steel-300">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          align="center"
          eyebrow="Process"
          title="From enquiry to dispatch"
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step} className="rounded-lg bg-steel-100 p-6 text-center">
              <span className="font-display text-3xl font-bold text-brass-600">
                {i + 1}
              </span>
              <p className="mt-2 font-semibold text-navy-900">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Call to action */}
      <section className="bg-brass-500">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-4xl font-bold tracking-wide text-navy-950">
            Have a drawing or a requirement? Get a quotation.
          </h2>
          <a
            href="/contact"
            className="rounded bg-navy-950 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-navy-800"
          >
            Request a quote
          </a>
        </div>
      </section>
    </>
  );
}