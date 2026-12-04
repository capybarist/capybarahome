// Coupley (the couples app) landing at coupley.capybaralabs.tech (app/coupley).
// The app itself is a separate repo (capybarist/coupley) and runs on its own
// domain; this page only presents it and sends people to the stores.

export const COUPLEY_URL = "https://coupley.capybaralabs.tech";
/** The web app, also what the store apps wrap. */
export const COUPLEY_APP_URL = "https://coupley.vercel.app";

export const COUPLEY = {
  // Not published yet. When live: App Store https://apps.apple.com/app/id<APPLE_ID>
  // and Google Play https://play.google.com/store/apps/details?id=com.capybaralabs.coupley
  appStore: undefined as string | undefined,
  googlePlay: undefined as string | undefined,
  privacy: `${COUPLEY_APP_URL}/privacy`,
  terms: `${COUPLEY_APP_URL}/terms`,
  contact: "capy@capybaralabs.tech",
};
