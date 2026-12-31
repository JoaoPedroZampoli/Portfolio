"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const raw =
    typeof params?.locale === "string" ? params.locale : defaultLocale;
  const dict = getDictionary(isLocale(raw) ? raw : defaultLocale);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="map page-title message">
      <div className="container">
        <h1>{dict.common.error}</h1>
        <p>{dict.common.errorText}</p>
        <div className="actions">
          <button className="button" type="button" onClick={reset}>
            {dict.common.tryAgain}
          </button>
        </div>
      </div>
    </div>
  );
}
