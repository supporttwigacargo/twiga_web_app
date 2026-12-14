import { supabase } from "@/lib/supabase";

// Customer reviews live in the Twiga Star Cargo management system
// (app.twigastarcargo.com). The website can only:
//   * submit_customer_review  -> saves a review as "pending"
//   * get_public_reviews      -> approved reviews + rating summary
// An Admin or Manager approves each review in the app before it shows here.
export type PublicReview = {
  name: string;
  location: string | null;
  rating: number;
  comment: string;
  date: string;
};

export type PublicReviews = { count: number; average: number | null; reviews: PublicReview[] };

export async function fetchPublicReviews(limit = 30): Promise<PublicReviews> {
  if (!supabase) throw new Error("Reviews are not configured.");
  const { data, error } = await supabase.rpc("get_public_reviews", { p_limit: limit });
  if (error) throw new Error(error.message);
  const value = data as { count?: number; average?: number | string | null; reviews?: PublicReview[] } | null;
  return {
    count: Number(value?.count ?? 0),
    average: value?.average == null ? null : Number(value.average),
    reviews: Array.isArray(value?.reviews) ? value.reviews : [],
  };
}

export type ReviewInput = {
  name: string;
  rating: number;
  comment: string;
  location?: string;
  language: "en" | "sw";
  source: "web" | "qr";
};

export async function submitReview(input: ReviewInput) {
  if (!supabase) throw new Error("Reviews are not configured.");
  const { error } = await supabase.rpc("submit_customer_review", {
    p_name: input.name,
    p_rating: input.rating,
    p_comment: input.comment,
    p_location: input.location || null,
    p_language: input.language,
    p_source: input.source,
  });
  if (error) throw new Error(error.message);
}
