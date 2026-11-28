# Still needed from Ines

Search `index.html` and the three `order*.html` pages for `[` to find every bracketed placeholder.

## Finesse Eau de Parfum
- Story copy received from Ines (Nov 2026) and in place on the homepage and `order.html`.
  Heart (Bulgarian rose, iris) and base (sandalwood, vanilla) are taken from that copy; confirm with her.
- Top notes: her copy doesn't name any. Still needed for the order page.
- Homepage note panels now show rose & iris, sandalwood and vanilla (Gemini mocks), captioned by note
  rather than top/heart/base. The short descriptors under each are drawn from her copy.
- Prices for 10 ml and 30 ml (sizes confirmed by Ines, Nov 2026).
- Confirm the name: her Instagram bio says "Eau du Parfum"; the site uses the standard "Eau de Parfum".
- Launch season for the top bar ("The first collection arrives [season]").

## Collection
- Three fragrances, all in 10 ml and 30 ml (Ines, Nov 2026): Finesse, Finesse Oud and Finesse for All.
  Product photos are in `assets/products` (originals in `assets/products/source`).
- Finesse Oud and Finesse for All: a one-line mood for the collection card, plus story and notes
  for their order pages (`order-oud.html`, `order-for-all.html`).
- Prices for all three, 10 ml and 30 ml.
- Her email had empty "Collection" and "Get updates" sections; copy for both still to come.

## About
- Two lines worth checking with her: "...recall memories, and experience particular emotions"
  (probably "evoke") and "it's noticeable enough as to become an olfactory encounter".

## Contact details
- Domain (placeholder: finessebyines.com in canonical, og tags, sitemap, robots)

## Media
- The hero and the Finesse note images are still Gemini mocks. The hero now shows the square bottle
  with a correct label, but it still needs a real wide photo before launch.
- Real Instagram posts for the @finessebyines row (currently paintings and stock photos).
- Logo as a vector (SVG/AI/PDF) for a sharper header.
- Emeline: the downloaded copy is free for personal use only. Needs a commercial licence before
  it can be used on the site beyond the logo image.

## Wiring
- Order pages (`order.html`, `order-oud.html`, `order-for-all.html`): size picker works, but "Notify me" only collects an email. Connect checkout
  (Stripe Payment Links or Shopify Buy Button) before launch.
- Footer email signup: connect a mailing list (Mailchimp, Kit, Klaviyo...).
- Contact form: connect a handler (Formspree or a Cloudflare Worker).
- Both forms currently just show a confirmation message without sending anything.
