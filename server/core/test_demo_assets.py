from pathlib import Path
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

    def test_static_files_use_the_build_output(self):
        name = "css/new.css"
        self.assertEqual(staticfiles_storage.url(name), "/static/css/new.css")
        self.assertEqual(Path(staticfiles_storage.path(name)), Path(settings.STATIC_ROOT) / name)
