function normalizeSiteUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://sudenasbaygin.vercel.app"
);

export const LINKEDIN_URL = "https://www.linkedin.com/in/sudenas-baygin/";
export const GITHUB_URL = "https://github.com/sudenasbaygin";
export const CONTACT_EMAIL = "sudenas0712@gmail.com";
export const CV_EN_PATH = "/cv/Sudenas_Baygin_CV_EN.pdf";
export const CV_TR_PATH = "/cv/Sudenas_Baygin_CV_TR.pdf";
