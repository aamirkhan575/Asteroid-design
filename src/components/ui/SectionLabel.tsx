/** Small mono label above section headings, e.g. "02 Services". */
export function SectionLabel({ number, children }: { number?: string; children: string }) {
  return (
    <span className="label">
      {number && <b>{number}</b>}
      {children}
    </span>
  );
}
