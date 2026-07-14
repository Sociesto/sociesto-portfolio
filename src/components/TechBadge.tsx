import { CREAM, DARK, LIGHT, O, OL, FB, EO } from "../app/theme";

/** Small pill used for tech-stack items in the project modal. Plain span, not the
 *  shadcn Badge — that component is wired to a different (light) theme's CSS vars,
 *  so a direct, token-driven styled span keeps it consistent with the rest of the
 *  dark/orange portfolio look instead of fighting shadcn defaults. */
export function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide"
      style={{
        fontFamily: FB,
        color: OL,
        backgroundColor: `${OL}14`,
        border: `1px solid ${OL}35`,
      }}
    >
      {label}
    </span>
  );
}
