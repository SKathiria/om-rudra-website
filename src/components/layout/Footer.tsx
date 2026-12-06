import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-steel-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold tracking-wide text-brass-500">
            OM RUDRA METATECH
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            Brass components manufactured in Jamnagar, Gujarat, India.
            (Placeholder text.)
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">
            Pages
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-brass-500"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{site.location}</li>
            <li>{site.email}</li>
            <li>{site.phone}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800 py-6 text-center text-xs text-steel-600">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}