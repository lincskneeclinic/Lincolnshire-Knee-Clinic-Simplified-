import React from "react";
import type { GoogleReviewsData } from "@/lib/googleReviews";

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-label={`${rating} out of 5 stars`} className="text-amber-500 tracking-tight">
      {"★".repeat(full)}
      <span className="text-border-clinical">{"★".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

export function GoogleReviewsBlock({
  data,
  limit = 5,
  fullText = false,
}: {
  data: GoogleReviewsData;
  limit?: number;
  fullText?: boolean;
}) {
  const shown = data.reviews.slice(0, limit);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6 text-sm">
        <span className="font-serif text-2xl font-bold text-deep-navy">{data.rating.toFixed(1)}</span>
        <Stars rating={data.rating} />
        <span className="text-text-secondary">
          {data.count} Google {data.count === 1 ? "review" : "reviews"}
        </span>
      </div>

      {shown.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {shown.map((r, i) => (
            <figure key={i} className="border border-border-clinical rounded-lg p-4 bg-white">
              <div className="flex items-center justify-between mb-2 text-xs">
                <Stars rating={r.rating} />
                <span className="text-text-muted">{r.relativeTime}</span>
              </div>
              <blockquote className={`text-sm text-text-secondary leading-relaxed ${fullText ? "" : "line-clamp-6"}`}>
                {r.text}
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold text-text-primary">{r.author}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <p className="mt-4 text-center text-[11px] text-text-muted">
        Reviews from Google, shown unedited.{" "}
        {data.mapsUrl && (
          <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline">
            View on Google Maps
          </a>
        )}
      </p>
    </div>
  );
}
