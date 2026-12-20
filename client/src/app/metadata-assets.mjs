/** @param {string} siteUrl @param {string} [mediaOrigin] */
export function metadataAssets(siteUrl, mediaOrigin) {
  const origin = new URL(mediaOrigin || siteUrl);
  if (origin.hostname === "codefusion-projects.s3.sa-east-1.amazonaws.com") {
    origin.hostname = "d2cj5gv0sab1kl.cloudfront.net";
  }
  const base = new URL(
    mediaOrigin ? "/static-ecw/static/meta/" : "/static/meta/",
    origin,
  );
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
