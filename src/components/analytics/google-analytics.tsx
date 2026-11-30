import { GoogleAnalytics as NextGoogleAnalytics } from "@next/third-parties/google";
import { GA_PLACEHOLDER_ID, siteConfig } from "@/lib/site-config";

export function GoogleAnalytics() {
  const gaId = siteConfig.gaMeasurementId;
  if (!gaId || gaId === GA_PLACEHOLDER_ID) return null;
  return <NextGoogleAnalytics gaId={gaId} />;
}
