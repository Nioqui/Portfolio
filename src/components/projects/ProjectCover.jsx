import Asterisk from "../ui/Asterisk";
import { useLanguage } from "../../i18n/context";

// Glow positions rotate per project so generated covers stay distinct but on-palette.
const GLOWS = ["78% 22%", "20% 75%", "70% 80%", "30% 25%"];

/**
 * Project visual. Uses `project.image` when provided; otherwise renders a
 * typographic cover built from the design system so the layout never looks empty.
 */
export default function ProjectCover({ project, index, className = "" }) {
  const { t, l } = useLanguage();
  if (project.image) {
    const contain = project.imageFit === "contain";
    return (
      <img
        src={project.image}
        alt={t("work.preview", { title: project.title })}
        loading="lazy"
        decoding="async"
        className={`size-full ${contain ? "bg-black object-contain p-[12%]" : "object-cover"} ${className}`}
      />
    );
  }

  const glow = GLOWS[index % GLOWS.length];

  return (
    <div
      role="img"
      aria-label={t("work.cover", { title: project.title })}
      className={`relative size-full overflow-hidden bg-surface ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at ${glow}, rgba(255,77,26,0.35), transparent 55%),
          linear-gradient(rgba(17,17,17,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(17,17,17,0.06) 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    >
      <span className="absolute -bottom-[0.12em] -right-[0.04em] font-display text-[clamp(8rem,22vw,16rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(17,17,17,0.3)]">
        0{index + 1}
      </span>
      <Asterisk className="absolute left-6 top-6 size-6 text-primary-text/80" />
      <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primary-text/70">
        {project.title}
        {project.status && (
          <>
            <br />
            {l(project.status)}
          </>
        )}
      </div>
    </div>
  );
}
