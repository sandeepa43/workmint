import { gaMeasurementId } from "@/lib/public-config";
import Script from "next/script";

export const GoogleAnalytics = () => {
  if (!gaMeasurementId) return null;
  const config = JSON.stringify({ anonymize_ip: true, allow_ad_personalization_signals: false });
  return (
    <>
      <Script id="ga-stub" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function gtag(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config','${gaMeasurementId}',${config});`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
    </>
  );
};
