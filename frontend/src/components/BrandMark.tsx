/**
 * TillScope logo: gradient tile with a white magnifier over three rising bars ("a view into
 * every till"), and a soft top highlight. Kept industry-neutral so it fits salons, spas and
 * parlours alike. Deliberately unlike the flat nav buttons so it never reads as something to click.
 * The same geometry is drawn in public/favicon.svg.
 */
export function BrandMark({ size = 36 }: { size?: number }) {
  const glyph = size * 0.56;
  return (
    <span
      aria-hidden
      className="relative flex shrink-0 items-center justify-center overflow-hidden text-white shadow-[0_2px_6px_rgb(37_99_235/0.35)]"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: 'linear-gradient(145deg, var(--brand-from), var(--brand-to))',
      }}
    >
      <span className="absolute inset-x-0 top-0 h-1/2 bg-white/15" />
      <svg
        viewBox="0 0 24 24"
        width={glyph}
        height={glyph}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative"
      >
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="M15.6 15.6 20.5 20.5" />
        <path d="M7.5 13v-1.5M10.5 13V8M13.5 13V10" />
      </svg>
    </span>
  );
}
