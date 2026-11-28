/** Editorial section marker: [01]   [ about me ] */
export default function SectionLabel({ index, label, className = "" }) {
  return (
    <div className={`flex items-baseline gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary-text ${className}`}>
      <span className="text-primary-text">[{index}]</span>
      <span>[ {label} ]</span>
    </div>
  );
}
