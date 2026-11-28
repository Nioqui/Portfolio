// Brand mark: a geometric N cut out of a rounded tile. Inherits the text colour.
const MARK =
  "M22 0H78A22 22 0 0 1 100 22V78A22 22 0 0 1 78 100H22A22 22 0 0 1 0 78V22A22 22 0 0 1 22 0Z M25 76V24H42L59 50V24H75V76H58L41 50V76Z";

function Logo({ size = 24, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <path d={MARK} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export default Logo;
