# Photos to replace

Every picture on the site is a stand-in from Wikimedia Commons. To use your own photo, save it under the same filenames in `assets/img/`, at all three widths (800, 1280 and 1920 px wide). Then delete the matching credit in the footer of `index.html`.

| Slot | Files | Shape | What your photo should show |
|---|---|---|---|
| `hero` | `hero-800/1280/1920.jpg` | Landscape 3:2, full screen | Your mother's hands at the machine in the shop, or a finished bridal blouse. Keep the left side calm and dark, because the headline sits there. |
| `maggam` | `maggam-800/1280/1920.jpg` | Portrait 3:4 | A close-up of a finished maggam blouse: the back, a sleeve or the neckline. |
| `fabric` | `fabric-800/1280/1920.jpg` | Wide, about 4:3, cropped to a band | Finished blouses on display, or the shop's fabric shelves. |
| Share image | `assets/og.jpg` | 1200 x 630 | The picture shown when the link is shared on WhatsApp or Instagram. |

Quick resize on a Mac: `sips -Z 1920 photo.jpg --out hero-1920.jpg` (repeat with 1280 and 800).

Logo: when you have it, send it as an SVG or a transparent PNG. It replaces the text wordmark "ARK Stitches & Studio" and `favicon.svg`.
