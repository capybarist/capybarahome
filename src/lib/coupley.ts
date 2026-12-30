// Coupley (the couples app) landing at coupley.capybaralabs.tech (app/coupley).
// The app itself is a separate repo (capybarist/coupley) and runs on its own
// domain; this page only presents it and sends people to the stores.

export const COUPLEY_URL = "https://coupley.capybaralabs.tech";
/** The web app, also what the store apps wrap. */
export const COUPLEY_APP_URL = "https://coupley.vercel.app";

export const COUPLEY = {
  // iPhone not published yet. When live: https://apps.apple.com/app/id6842497678
  appStore: undefined as string | undefined,
  googlePlay: "https://play.google.com/store/apps/details?id=com.capybaralabs.coupley" as string | undefined,
  signIn: `${COUPLEY_APP_URL}/login`,
  privacy: `${COUPLEY_APP_URL}/privacy`,
  terms: `${COUPLEY_APP_URL}/terms`,
  contact: "capy@capybaralabs.tech",
};
