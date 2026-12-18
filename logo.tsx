import { Link } from "@tanstack/react-router";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="shadiwebsite home">
      <svg viewBox="0 0 48 48" className="size-10 shrink-0" aria-hidden="true">
        <path
          d="M24 38C17 31.8 8.5 25.5 8.5 17.8c0-5 3.4-8.3 8.2-8.3 3.2 0 5.7 1.6 7.3 4.2 1.7-2.6 4.1-4.2 7.3-4.2 4.8 0 8.2 3.3 8.2 8.3C39.5 25.5 31 31.8 24 38Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
          className="text-gold"
        />
        <path d="M14 26.5c5.7.8 10.8-1.7 14-7.5 1.6 5.8 4.2 9.1 8.2 10.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={inverse ? "text-cream" : "text-primary"} />
      </svg>
      <span className={`font-display text-[1.7rem] font-semibold leading-none tracking-tight ${inverse ? "text-cream" : "text-primary"}`}>
        shadi<span className="text-gold">website</span>
      </span>
    </Link>
  );
}
