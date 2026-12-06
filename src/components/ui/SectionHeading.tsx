type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-brass-600">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-display text-4xl font-bold tracking-wide md:text-5xl ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 leading-relaxed ${light ? "text-steel-300" : "text-steel-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}