from unittest import skipUnless

from django.conf import settings
from django.core.files.storage import default_storage
from django.contrib.staticfiles.storage import staticfiles_storage
from django.test import SimpleTestCase


@skipUnless(getattr(settings, "AWS_STORAGE_BUCKET_NAME", "") == "codefusion-projects",
            "Requires the demo storage configuration")
class DemoAssetsTests(SimpleTestCase):
    def test_public_media_url_uses_cloudfront(self):
        self.assertEqual(
            default_storage.url("example/item.jpeg"),
            "https://d2cj5gv0sab1kl.cloudfront.net/static-ecw/media/example/item.jpeg",
        )

    def test_static_collection_stays_local(self):
        self.assertEqual(
            staticfiles_storage.url("img/icon.png"),
            "https://d2cj5gv0sab1kl.cloudfront.net/static-ecw/static/img/icon.png",
        )
        self.assertTrue(staticfiles_storage.path("img/icon.png").endswith("img/icon.png"))
