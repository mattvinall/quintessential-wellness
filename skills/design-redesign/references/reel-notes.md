# Reel extraction notes, 1 December 2026

Rechecked on 3 December 2026 against the user's two supplied reels. Native browser frames covered each of David Feldman's ten demonstrations and Nick Saraev's five named tools. The full timed transcripts were retrieved before the user disabled Firecrawl; subsequent verification used native browser/web tools. Do not reuse the former provider workflow. The browser duration for the motion reel was roughly 45 seconds versus the transcript's roughly 47 seconds, so timestamp ranges below are approximate.

Paraphrased notes, not verbatim scripts. Spoken text came from third-party automatic transcripts. Caption metadata identifies creators but does not verify their claims. A transcript does not prove full video playback; browser visual inspection is separate evidence.

## Motion

David Feldman, @theecommguy. [Reel DgJO_e6tVkF](https://www.instagram.com/reel/DgJO_e6tVkF/). Influencers.club timed English transcript, approximately 47.4 seconds. Track kind was not supplied; text has obvious recognition errors.

- 0–7.3 s: approximately 50 ms stagger for list rows; 150–250 ms dropdown motion.
- 7.3–17.6 s: shorter exits; popovers begin near full size, around 0.95.
- 17.6–31 s: physical qualities including squash/stretch, anticipation, delayed detail movement and arcs.
- 31–47.4 s: use easing; reserve bounce for occasional delight rather than routine controls or deletion dialogs.

Application: restrained continuity and fast feedback. Physical effects are optional. Bound cascade duration and respect reduced motion.

## Small product details

Aidan Murphy, @murphmaxxing. [Reel De-D3TxhKCs](https://www.instagram.com/reel/De-D3TxhKCs/). Influencers.club timed English transcript, approximately 29.5 seconds. Track kind was not supplied. Several terms are phonetically mistranscribed; these notes normalize likely intended terms without claiming exact speech.

- 0–8.1 s: skeletons, optimistic updates, command-menu access, shortcut hints and undo feedback.
- 8.1–16.8 s: stale-while-revalidate, pre-rendering, image placeholders, transitions and interruptible motion; also mobile sheet/back interactions.
- 16.8–23.4 s: forgiving targets, safe areas, code autofill, tabular numbers, balanced headings, continuous corners, request idempotency and forgiving pointer paths into submenus.
- 23.4–29.5 s: promotional call to action, excluded from design guidance.

Application: preserve work and layout during refresh, readable numeric type, clear feedback and recovery. Shortcuts, optimistic updates, backend safeguards and mobile behaviors require their own scope justification.

## Color method

Harry Salce, @harr.ysalce. [Reel DgSvcZOxMfO](https://www.instagram.com/reel/DgSvcZOxMfO/). AnyAPI untimed English transcript; duration was null. Influencers.club returned not_found before the fallback succeeded. Browser metadata separately exposed a roughly 29.5-second video.

The creator proposes selecting a base hue, rotating hue by 137.5 degrees, reducing the base saturation by 61.8%, setting brightness to 81%, and multiplying that brightness by 0.382 for a darker color. The transcript ambiguously calls hue 177 blue; do not infer a sampled palette from that text.

Assessment: a candidate-generation heuristic. A 137.5-degree rotation is not a standard 180-degree complementary hue. Color-picker brightness is not WCAG relative luminance, and brightness multiplication does not guarantee contrast. The spoken wording does not establish a complete color-space conversion or an unambiguous saturation operation. Generate candidates, tune perceptually and measure actual foreground/background pairs.

## Nick Saraev's toolchain reel

[Reel Dgc2pEQAIr2](https://www.instagram.com/reel/Dgc2pEQAIr2/). On-screen visuals and transcript identify:

- [Astryx](https://github.com/meta/astryx): a component/design system with CLI and agent guidance, not a guarantee of a distinctive page.
- [Hallmark](https://github.com/Nutlope/hallmark): design direction, material themes, custom direction and anti-template checks.
- [21st](https://21st.dev/mcp): component search/retrieval through MCP and its official Codex plugin. Installation, authentication, live tools and paid AI-generation entitlement are distinct.
- [Hairline](https://github.com/lucasmarkes/hairline): pointer-responsive isometric line figures and a skill for creating them under its ten local drawing/motion rules.
- [Unslop](https://github.com/heydamir/unslop): Damir Sokolovsky's ordered redesign/audit skill, CC BY 4.0. Preserve attribution in adaptations.

The nine-pass visual summary shows spacing, color, icons, copy, type, layout, details, visuals and motion. Treat promotional popularity counts and promised quality as creator claims. The installed premium-site skill coordinates these tools by purpose; see its references/toolchain.md and references/quality-gates.md for the sequence, scoped motion lessons and verified setup state.

## Accessibility and token references

- [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): normal text 4.5:1 and large text 3:1, with defined exceptions.
- [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): meaningful control and state cues 3:1 against adjacent colors.
- [Radix scale roles](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale): separate background, component, border, solid-fill and text steps with distinct theme mappings.

## User-specific decisions

Pipeline: black dark canvas, cyan primary, purposeful amber/red/green/violet support. White light canvas, blue primary, deeper semantic colors. Dark-mode glow allowed; light-mode glow excluded. Existing shadcn/Radix primitives and official logos. No redundant Research tab, instruction rail, loose text links or filler copy. Paper review precedes implementation approval.
