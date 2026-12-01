/**
 * White-label names. Set per deployment:
 *   NEXT_PUBLIC_BRAND_NAME  site name shown in titles, logo, checkout (default "Academy")
 *   NEXT_PUBLIC_PLAN_NAME   name of the paid subscription plan (default "All Access")
 */
export const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || "Academy";
export const PLAN_NAME = process.env.NEXT_PUBLIC_PLAN_NAME || "All Access";
