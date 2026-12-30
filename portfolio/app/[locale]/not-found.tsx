"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/navigation";

export default function NotFound() {
  const params = useParams();
  const raw =
    typeof params?.locale === "string" ? params.locale : defaultLocale;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <div className="map page-title message">
      <div className="container">
        <h1>{dict.common.notFound}</h1>
        <p>{dict.common.notFoundText}</p>
        <div className="actions">
          <Link className="button" href={localePath(locale)}>
            {dict.common.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
