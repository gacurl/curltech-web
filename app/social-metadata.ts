import type { Metadata } from "next";

export const sharedOpenGraph = {
  title: "CurlTech | Operational Systems Practice",
  description:
    "Practical support for workflow clarity, reliable records, and operational modernization.",
  siteName: "CurlTech",
  images: [
    {
      url: "/brand/curltech-icon-square.png",
      width: 512,
      height: 512,
      alt: "CurlTech"
    }
  ],
  locale: "en_US",
  type: "website"
} satisfies Metadata["openGraph"];
