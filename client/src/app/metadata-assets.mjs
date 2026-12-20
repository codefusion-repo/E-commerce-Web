/** @param {string} siteUrl @param {string} [mediaOrigin] */
export function metadataAssets(siteUrl, mediaOrigin) {
  const base = new URL(
    mediaOrigin ? "/static-ecw/static/meta/" : "/static/meta/",
    mediaOrigin || siteUrl,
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
