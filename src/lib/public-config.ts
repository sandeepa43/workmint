const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";
const adSlot = process.env.NEXT_PUBLIC_AD_SLOT_DISPLAY ?? "";
const measurementId = process.env.NEXT_PUBLIC_GA_ID ?? "";
const siteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "";

export const adsenseClientId = /^ca-pub-\d{10,20}$/.test(adsenseClient) ? adsenseClient : "";
export const adsensePublisherId = adsenseClientId.replace(/^ca-/, "");
export const adSlotDisplay = /^\d{6,20}$/.test(adSlot) ? adSlot : "";
export const adsEnabled = process.env.NEXT_PUBLIC_ADS_ENABLED === "true" && Boolean(adsenseClientId) && Boolean(adSlotDisplay);
export const gaMeasurementId = /^G-[A-Z0-9]{4,}$/.test(measurementId) ? measurementId : "";
export const googleSiteVerification = /^[A-Za-z0-9_-]{8,128}$/.test(siteVerification) ? siteVerification : "";
export const bingSiteVerification = /^[A-Za-z0-9]{8,64}$/.test(bingVerification) ? bingVerification : "";
