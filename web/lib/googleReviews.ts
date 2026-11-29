// Server-side fetch of the clinic's Google rating and reviews (Places API (New)).
// Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID. If either is missing, or the
// request fails, this returns null and the site falls back to its static wording.

export interface GoogleReview {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
}

export interface GoogleReviewsData {
  rating: number;
  count: number;
  mapsUrl: string | null;
  reviews: GoogleReview[];
}

// Google's terms restrict long-term caching of Places content, so keep this short.
const REVALIDATE_SECONDS = 60 * 60;

export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en-GB`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    );
    if (!res.ok) {
      console.error("Google Places request failed:", res.status);
      return null;
    }
    const data = await res.json();
    if (typeof data.rating !== "number" || !data.userRatingCount) return null;

    const reviews: GoogleReview[] = (Array.isArray(data.reviews) ? data.reviews : [])
      .map((r: any) => ({
        author: r?.authorAttribution?.displayName || "Google user",
        rating: Number(r?.rating) || 0,
        text: (r?.text?.text || r?.originalText?.text || "").trim(),
        relativeTime: r?.relativePublishTimeDescription || "",
      }))
      .filter((r: GoogleReview) => r.rating > 0 && r.text.length > 0);

    return {
      rating: data.rating,
      count: data.userRatingCount,
      mapsUrl: data.googleMapsUri || null,
      reviews,
    };
  } catch (err) {
    console.error("Google Places request error:", err);
    return null;
  }
}
