# Quintessential Wellness: local design review

Three Next.js review designs with shared factual content and nine pages per concept. The older Vercel previews and live clinic site are untouched.

```sh
npm ci
npm run dev
```

Review deployment: https://quintessential-wellness-next-review.vercel.app/ (Vercel account access required).

Open **http://localhost:3107**. Choose **Windowlight**, **Common Ground** or **Stillwater**. The collective leads with naturopathic care and Skin Health Club. The Services menu includes individual service pages. All phone, Jane, Maps and social links point to the destinations recovered from the existing review. No appointments are submitted by this app.

```sh
npm run check
npm run build
python3 -m http.server 3108 --bind 127.0.0.1 --directory out
# In another terminal:
npm run qa -- http://localhost:3108
```

`npm run build` exports the 28 review pages to `out/`. The QA script checks 320, 390, 768 and 1440px, internal links, booking destinations, noindex, image loading, native FAQ, mobile navigation, keyboard, reduced motion and axe accessibility. It does not book an appointment or submit a form.

The original repository and its QA script were inaccessible here; this standalone build includes its own focused equivalent. Original PRD access is still needed before reconciling source. See [design decisions, sources and production approvals](docs/LOCAL-DESIGN.md).

All review pages remain noindex. This separate proposal is published from the private `mattvinall/quintessential-wellness-next-review` repository to a Git-connected Vercel review project of the same name. Pushes to `main` update the review site; branch pushes create previews. Vercel builds the static export with `npm run build` and serves `out/`. No DNS or live clinic domain is configured. January 14, 2027 remains the stated target, subject to client approvals.

## Shared design skills

The complete `design-redesign` and `premium-site` skill folders are included in [skills/](skills/README.md), with download and installation instructions for collaborators.
