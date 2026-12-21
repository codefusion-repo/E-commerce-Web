/** @param {string} siteUrl @param {string} [mediaOrigin] */
export function metadataAssets(siteUrl, mediaOrigin) {
  const origin = mediaOrigin && new URL(mediaOrigin);
  const useExternal = origin &&
    origin.hostname !== "codefusion-projects.s3.sa-east-1.amazonaws.com" &&
    origin.hostname !== "d2cj5gv0sab1kl.cloudfront.net";
  const base = useExternal
    ? new URL("/static-ecw/static/meta/", origin)
    : new URL("/static/meta/", siteUrl);
  const asset = (name) => new URL(name, base).href;

  return {
    openGraph: asset("opengraph-image.png"),
    twitter: asset("twitter-image.png"),
    icons: {
      icon: asset("favicon.ico"),
      apple: asset("apple-icon.png"),
      shortcut: asset("icon.png"),
    },
  };
}
