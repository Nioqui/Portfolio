import { useEffect, useState } from "react";
import { useLanguage } from "../../i18n/context";
import { site } from "../../content/site";

const format = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

/** Live local time in the author's timezone. */
export default function LocalTime({ className = "" }) {
  const { t } = useLanguage();
  const [time, setTime] = useState(() => format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTime(format(new Date())), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className={`tabular-nums ${className}`} aria-label={t("contact.timeLabel", { place: site.location })}>
      {time} GMT−3
    </time>
  );
}
