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
  Each order page swaps between the 30 ml photo and a 10 ml travel-spray photo (Dec 2026) with the size buttons.
- Finesse for All: description received from Ines (Dec 2026) and in place on `order-for-all.html`.
  Notes split from that copy as top bergamot, heart bamboo, base sandalwood; confirm with her.
  The card's mood line ("Bergamot, bamboo and creamy sandalwood") is drawn from it too.
- Finesse Oud: Ines says its description is "under construction". The card and order page say
  "Description coming soon", and the notes list is left out until it arrives.
  (Her note read "Product description for Finesse- Under construction"; Finesse already has copy,
  so this was taken to mean Oud. Confirm.)
- Prices for all three, 10 ml and 30 ml.
- Her email had empty "Collection" and "Get updates" sections; copy for both still to come.

## Services: Perfume Bar
- Section added on the homepage (`#perfume-bar`) with Ines's copy (Dec 2026) and the contact form
  now has an enquiry type and an event date field. Pricing, group sizes and how long a session runs
  are not on the site yet; add them if Ines wants them shown.

## Events
- Homepage `#events` section (nav tab between Perfume Bar and Contact, Dec 2026). No events sent yet,
  so it says none are scheduled and points to the mailing list and the Perfume Bar. Needs dates,
  names and places from Ines; confirm this is what she meant by "Events".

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
