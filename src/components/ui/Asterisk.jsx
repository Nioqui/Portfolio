/** Brand mark: the eight-armed asterisk used across the identity. */
export default function Asterisk({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor" {...props}>
      {[0, 45, 90, 135].map((deg) => (
        <rect key={deg} x="41" y="0" width="18" height="100" rx="2" transform={`rotate(${deg} 50 50)`} />
      ))}
    </svg>
  );
}
