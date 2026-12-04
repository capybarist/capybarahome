import { CoupleyLanding } from "./CoupleyLanding";

// Served at coupley.capybaralabs.tech (next.config.ts rewrites that host's / to
// /coupley) and, as a fallback, at capybaralabs.tech/coupley.
export default function CoupleyPage() {
  return <CoupleyLanding />;
}
