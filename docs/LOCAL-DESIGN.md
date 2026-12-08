# Quintessential Wellness: local Next.js proposal

This is a separate review proposal. The starting workspace was empty. The private repository and `docs/three-design-directions/design.md` returned 404 with both available GitHub connections, so this is not a migration of the original review source. The proposal has its own private GitHub repository and Git-connected Vercel review project, `quintessential-wellness-next-review`. No existing remote, Vercel project, domain or older preview has been modified.

## Approved direction and business priority

This is a wellness collective, not a massage-led website. Lauren’s massage clientele is established; the site should help the independent practitioners joining her attract their own clients. Naturopathic care and Skin Health Club lead the service navigation and discovery components. Every practice manages its own clients, fees and appointments. Lauren’s phone booking, rates and hours belong on her own massage page.

All three variants share one **light coastal palette**. There are no large dark-green surfaces. The original logo is retained; its sampled dominant colour is **#B9AFA2** (RGB 185, 175, 162). Delicate original leaf SVGs accompany it.

| Role | Hex | Use |
| --- | --- | --- |
| Warm white | #F7FAF7 | Main page surface |
| Coastal mist | #E5EEE7 | Quiet section fields |
| Sage | #CCDCCE | Practice and calendar surfaces |
| Sea glass | #D7E5E6 | Supporting imagery and service fields |
| Muted sage | #60756B | Primary actions; 4.69:1 with warm-white text |
| Slate copy | #3F4B48 | Main readable text |
| Logo taupe | #B9AFA2 | Logo and leaf artwork; address text on slate #394443 is 4.67:1 |

| Concept | Distinct components | Font pairing |
| --- | --- | --- |
| Windowlight | Editorial masthead and magazine spread, overlapping image documents and address card, keyboard-operated practice browser, layered profiles and session folio | Newsreader + Figtree |
| Common Ground | Sculpted reception image stack, two featured growing practices with compact supporting cards, two-column profiles, appointment card and seven-day hours calendar | Figtree, with the retained script logo as the contrasting brand voice |
| Stillwater | Immersive clinic scene with foreground paper invitation, expandable practice/profile directory, scrollable session tickets and an hours timeline | Gloock + Manrope |

The homepages emphasise collective discovery and independent booking. Massage pricing is confined to Lauren’s page. Homepage imagery shows the shared arrival/waiting space; the massage room image belongs with the relevant service. All generated clinic photographs remain labelled concepts. No fabricated portraits, testimonials, review excerpts or treatment-outcome claims are used.

## Content map

- **Home:** understand the collective, choose a practice, connect directly with a practitioner and find the entrance. Naturopathic care and skin treatments appear first.
- **Services:** overview of the four independent practices, with links to individual service pages.
- **Naturopathic Care:** HD Health introduction, Hailey’s supplied portrait, direct Jane booking, practitioner information and practical visit FAQ.
- **Skin Treatments:** Skin Health Club introduction, Sarah’s current published service description, direct Jane booking and practical visit FAQ.
- **Massage & Reflexology:** honest pending profile and booking status; no fabricated practitioner or destination.
- **Practitioners:** all four profiles with concept-specific layouts. Hailey’s supplied portrait/socials are retained; missing portraits use typographic identities.
- **Massage Therapy:** Lauren’s published rates, HST, hours, percussion therapy, first-visit information and native FAQ. Interactive session choices in Windowlight/Common Ground; session tickets in Stillwater. Hours use a week panel, daily calendar or timeline respectively.
- **Deep Tissue Massage:** published explanation, comfort preferences, phone booking and internal navigation.
- **Visit Us:** actual Ontario aerial, original exact route geometry and street labels, written directions, Maps and phone fallback. Attribution retained.

Graphic richness is expressive photographic/editorial: layered clinic concepts, coastal contour SVGs, window geometry, dimensional service medallions, independent-practice identity cards and the framed real aerial. Motion is feedback, plus one bounded 650 ms image-stack arrival on desktop: stable link targets, brief hover/selection transitions, a native FAQ, practice tabs/disclosures and a keyboard-accessible mobile/services menu. Reduced motion preserves the full content and states. The aerial is real imagery, not generated.

## Research, inspected 7 December 2026

- [305 Helena contact](https://305helena.ca/contact/): spacious olive contact panel, explicit independent-practice explanation and practitioner-finding action. Borrow clear responsibility for appointments; avoid an extra general enquiry form between visitor and practitioner.
- [Hendriks Doula Services](https://hendriksdoulaservices.com/): personal introduction, plainly named service choices, slate blue/white, repeated contact action and practical FAQ. Borrow the human introduction and direct service choices. Its testimonials are not carried over.
- [Everwell](https://everwellnd.com/): immersive photographic opening, understated controls, discipline-based service exploration and persistent booking access. Borrow image scale and useful service hierarchy; avoid its darker atmosphere and integrated-care claims because Quintessential’s practitioners operate independently.
- [Origin Wellness](https://www.originwellness.ca/): straightforward service/fee and location information, booking access and explicit variation in individual hours. Borrow practical clarity; use a quieter visual hierarchy.
- [Current review](https://quintessential-wellness-review.vercel.app/): all three concept homepages and shared interior content inspected. Rates, names, booking destinations, images and driveway geometry recovered from this source.
- [Hornets renewal Figma](https://www.figma.com/design/Mokx7skvsSIawUFAMHbjwT/2027-Renewal?node-id=3015-1962): inspected the supplied copy node, parent section `3016:2139` and full landing frame `1:2` through the connector. Transferable lessons: repeated original motif, purposeful depth, strong hierarchy and different component compositions for practical content. No Hornets assets, fonts or claims were reused. Static Figma does not prove motion.

Astryx CLI 0.7.17 was accessible. Its library template, Collapsible API/Showcase and SegmentedControl API were studied. No Astryx runtime was adopted. Bespoke native radio groups expose the rates; details/summary keeps the FAQ available without JavaScript. Hallmark supplies custom-direction craft checks; the refinement order follows Unslop by Damir Sokolovsky, CC BY 4.0 (https://heydamir.design/unslop). The first rates/hours layout was rejected and replaced with a materially different component, followed by rendered inspection.

## Before production

- Obtain the repository and PRD, reconcile this proposal with current source and Lauren’s feedback, and select a direction. January 14, 2027 was reconfirmed as the target; none of the previous designs was selected.
- Approve rates, HST, hours, policies, percussion therapy and current offerings with Lauren.
- Confirm Hailey’s preferred display name, portrait and social handles; confirm Sarah’s details and the fourth practitioner’s name, bio, portrait and booking destination.
- Replace labelled concept images with Lauren’s real photographs and secure portrait permissions.
- Confirm driveway, parking and accessibility details with Lauren.
- Keep noindex until explicit launch approval. Add final canonical URLs and a sitemap only after the live domain is authorized. No canonical points at a preview or the old clinic site.

Asset provenance: logo, waiting-room concept, Hailey portrait and aerial were copied from the existing review’s `/assets/` directory. The shared clinic reception and massage treatment-room concepts were created with the built-in image-generation tool and saved locally as WebP assets. Original window/treatment linework and stroke icons are native SVG. Aerial imagery © King’s Printer for Ontario, [Open Government Licence – Ontario](https://www.ontario.ca/page/open-government-licence-ontario). Original vector path and label coordinates are retained in `components/arrival-guide.tsx`.
## Image prompts

Built-in image generation was used. Project assets: `public/assets/shared-clinic.webp` and `public/assets/clinic-windowlight-v2.webp`. The clinic image was revised to remove the rug for a more professional treatment setting. The original generation files remain in Codex’s generated-image directory; only the selected compressed assets are used by the site.

### Shared collective reception

Homepage asset: `public/assets/shared-clinic.webp`, created with the built-in image-generation tool. The massage room image is used with the relevant service rather than as the collective’s main visual.

Use case: photorealistic-natural. Asset type: wide photographic website hero for a clearly labelled professional shared wellness clinic concept, not actual premises. Show an airy premium independent wellness collective reception and waiting area in Ontario. This is a professional clinic shared by a naturopathic practitioner, a skin treatment practitioner and massage therapists. Main subject is the welcoming common space: a generous bank of large windows with sheer solar blinds on the left, three separate comfortable professional upholstered waiting chairs in muted sea-glass blue and light sage, a clean warm white reception counter with a modest light-oak front on the right, discreet closed storage and a short bright corridor with separate treatment room doors beyond. The space must feel professional, immaculate, spacious and quiet, not residential and not a spa. Soft natural daylight, warm white walls, pale oak commercial flooring, one restrained indoor plant, subtle slate-grey details. Architectural editorial photography with believable level perspective, refined and realistic materials, 35mm lens, broad landscape 16:9 composition. Coastal palette of warm white, sea glass, soft sage, driftwood and light oak. No massage table visible, no bed, no sofa, no rug, no candles, no spa stones, no residential kitchen, no ornate sculptural furniture, no big arches, no people, no writing, no logos, no signage, no watermarks. The scene should communicate a shared professional clinic and a comfortable first arrival rather than any single treatment.

### Massage room concept

Use case: photorealistic-natural. Asset type: landscape website hero photograph for a clearly labelled clinic design concept, not the real premises. Create an exceptionally beautiful but believable professional registered massage therapy treatment room in Ontario. A wide bank of large modern windows on the left brings soft natural morning light into a generous spacious room. A professional adjustable massage table with crisp white linen and a proper face cradle is the unmistakable main subject, positioned on the right two thirds, with clear working space around it. Pale warm plaster walls, understated honey oak clinical storage with a small integrated sink, folded towels, a discreet slate-blue upholstered practitioner stool, minimal greenery outside. Refined warm coastal colour palette, warm white, pale blue, natural oak. Architectural editorial photography, level perspective, 35mm lens, wide horizontal 16:9 crop, sophisticated authentic light, fine tactile material detail, restrained shadows, bright and welcoming without overexposure. Left third quieter with window light for an optional graphic crop. No home living room, no sofa, no bedroom, no beds, no spa candles, no stones, no sculpture, no curved fantasy architecture, no people, no logos, no signage, no letters, no text. This must look like a clean professional wellness treatment room with the massage table clearly visible.

### Clinic revision

Edit this clinic concept photograph. Remove only the woven floor rug under and around the massage table and extend the existing light honey oak commercial flooring seamlessly across that entire area. Preserve the exact room, camera angle, wide windows, massage table, linen, cabinet, sink, stool, sunlight, colours, plant and all other details. The result must look like a clean professional registered massage clinic with hygienic unobstructed wipe-clean flooring, not a residential room. No text or logos.

## Component refinement, 8 December

The Hornets Figma landing frame and referral section were inspected again through the connector. The transferable qualities are purposeful foreground/background separation, repeated brand-related graphics, section-specific components and clear action hierarchy. No Hornets assets or copy were reused. Native components remain bespoke; Astryx was studied for interaction primitives, not adopted as a runtime. Changes apply to service discovery, real/placeholder identities, direct booking, massage sessions, hours, first-visit steps, FAQs and wayfinding as well as the opening composition.
