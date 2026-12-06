import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  label: string;
  className?: string;
};

export default function PhotoSlot({ src, alt, label, className = "" }: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-lg bg-brushed ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-brass-500/70 transition-transform duration-700 group-hover:scale-105">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest">
            Photo placeholder
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-linear-to-t from-navy-950/85 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-4 font-display text-xl font-semibold tracking-wide text-white">
        {label}
      </p>
      <div className="absolute left-0 top-0 h-1 w-0 bg-brass-500 transition-all duration-500 group-hover:w-full" />
    </div>
  );
}