import { adsensePublisherId } from "@/lib/public-config";

const googleSellerId = "f08c47fec0942fa0";

export const GET = () => {
  if (!adsensePublisherId) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return new Response(`google.com, ${adsensePublisherId}, DIRECT, ${googleSellerId}\n`, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
