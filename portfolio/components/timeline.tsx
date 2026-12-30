import type { Locale } from "@/i18n/config";
import type { TimelineEntry } from "@/types";

import { ChalkTitle } from "@/components/chalk-title";
import { Doodles } from "@/components/doodles";

interface TimelineProps {
  title: string;
  entries: TimelineEntry[];
  locale: Locale;
}

export function Timeline({ title, entries, locale }: TimelineProps) {
  return (
    <div className="container">
      <div className="panel">
        <ChalkTitle as="h2" text={title} />
        <Doodles items={entries.map((entry) => entry.doodle)} origin="left" />
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              <span className="period handwritten">{entry.period[locale]}</span>
              <div>
                <h3 className="handwritten">{entry.title[locale]}</h3>
                <p className="handwritten">{entry.text[locale]}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Timeline;
