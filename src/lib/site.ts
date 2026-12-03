/**
 * Single source of truth for the site's public URL and identity.
 *
 * Set NEXT_PUBLIC_SITE_URL once a custom domain is in place. On Vercel the
 * production URL is detected automatically, so link previews, robots.txt and
 * the sitemap all resolve correctly without any configuration.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dhairya Patel",
  url: siteUrl,
  jobTitle: "B.Tech CSE (AI & ML) student",
  description: "Dhairya Patel is a first-year B.Tech CSE (AI & ML) Hons. student at UIT, Karnavati University, specialising in Generative AI with IBM, working with C and Arduino.",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Unitedworld Institute of Technology, Karnavati University" },
  email: "mailto:dmp20080716@gmail.com",
  knowsAbout: ["Generative AI", "C", "Arduino", "Internet of Things"],
  sameAs: ["https://www.linkedin.com/in/dhairya-patel-2ba719433", "https://www.instagram.com/dhairyaaoffsidee/"],
} as const;
