import assert from "node:assert/strict";
import { test } from "node:test";
import { metadataAssets } from "../src/app/metadata-assets.mjs";

const site = "https://shop.example";

function expected(prefix) {
  return {
    openGraph: prefix + "opengraph-image.png",
    twitter: prefix + "twitter-image.png",
    icons: {
      icon: prefix + "favicon.ico",
      apple: prefix + "apple-icon.png",
      shortcut: prefix + "icon.png",
    },
  };
}

test("all five metadata URLs use the store prefix exactly once on S3", () => {
  const origin = "https://assets.example";
  for (const suffix of ["", "/", "/static-ecw/"]) {
    assert.deepEqual(
      metadataAssets(site, origin + suffix),
      expected(origin + "/static-ecw/static/meta/"),
    );
  }
});

test("without an asset host, keep site-relative static paths", () => {
  for (const unset of [undefined, ""]) {
    assert.deepEqual(metadataAssets(site, unset), expected(site + "/static/meta/"));
  }
});

test("the existing demo origin resolves to CloudFront", () => {
  assert.deepEqual(
    metadataAssets(site, "https://codefusion-projects.s3.sa-east-1.amazonaws.com/"),
    expected("https://d2cj5gv0sab1kl.cloudfront.net/static-ecw/static/meta/"),
  );
});
