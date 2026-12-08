---
name: design-redesign
description: Refine an existing product interface using its actual workflows, established components, purposeful color, depth, and accessible light and dark themes. Use for substantial visual redesigns, including Paper designs, rather than greenfield branding or technical architecture.
---

# Design Redesign

Improve how the product works and feels. Preserve capabilities and saved data. A library supplies primitives; composition, hierarchy, states and interactions establish quality.

## Understand before drawing

Inspect the real page, its controls and states, and nearby successful product surfaces. Establish what the user sees, decides and does next. Identify duplicated onboarding or setup. Recommend removing a redundant surface rather than polishing an unnecessary step. Do not silently delete capabilities from code.

Respect the current authorization stage. Preview-before-implementation means design changes only until approval. Use the named design tool and keep its native work editable.

## Establish the component standard before expanding

Inspect the user's successful product references as actual component sources. Read their implementation and inspect matching rendered or native design states. Identify what makes them work: content structure, interaction, identity, color roles, density and surface hierarchy. Carry that judgment across pages; the user should not have to prescribe every component. Reading this skill or repeating its vocabulary does not establish that it was applied.

For an existing Pipeline product UI, use the current Agents, Signals and Workflows surfaces and the shared AI model picker as quality references. Read [component-quality.md](references/component-quality.md) for the specific lessons and the rejected redesign anti-pattern. Verify those references against the current product rather than copying an old mockup's capabilities. An explicit blank-slate firm or brand brief overrides this product-reference route; retain only the assets and constraints the user asks to keep.

For substantial marketing-site work, use the installed premium-site workflow to coordinate the applicable Hallmark, 21st, Astryx, Hairline and Unslop stages. Choose tools by the content; do not combine every runtime library or impose every style rule merely because the tools are installed. Inspect real component states before composing them. Use native web/browser research and respect disabled integrations. Do not use Firecrawl.

Build one representative view that exercises the important components before multiplying it across tabs and states. Compare it directly with the references. If the composition still reads as generic forms and neutral buttons, revise it before expanding. This is a design quality checkpoint, not an extra user approval ceremony. When the user rejects the direction, stop propagating it; do not answer with another cosmetic variation or a larger coverage matrix.

In a whole-site redesign, that representative view must include a consequential interior component, not just the hero. Preserve facts and booking paths while reconsidering their presentation. The [Hornets component-craft case](../premium-site/references/hornets-component-craft.md) shows how to transfer a reference's graphic language, depth and section-specific composition without importing its sports styling or assuming motion from a static design.

Follow the current theme scope. A direction can be established in one theme and translated through shared components and tokens. Do not produce a second set of theme mockups merely to increase coverage when the user wants a single direction. Supported-theme implementation checks remain necessary when implementation is authorized.

## Compose real components

Inventory existing components before adding a library. Reuse Button, Tabs, Toggle Group, Select, Input Group, Avatar, Badge, Table, Dialog, Sheet, Tooltip and feedback patterns. Use installed APIs, not an assumed newer version. Avoid broad CSS that flattens every control, surface and selected state.

For a GTM product, read [gtm-patterns.md](references/gtm-patterns.md). Preserve familiar lead, company, campaign, source, signal and approval concepts. A useful chat-plus-results workspace is different from a decorative instruction sidebar; choose the layout by the work being done.

Choose components by the content and action, not by a page-wide form template. For example: question-and-answer content suits an accordion; shareable resources suit resource rows or cards; a next action suits an action card; evidence and decisions suit review cards; comparable people and permissions suit aligned rows or a matrix. Use fields when the user is editing. Preserve an existing inline-edit workflow when useful, but do not make every saved item look permanently editable. These are choices to evaluate, not a mandate to turn every section into cards.

- Align search, filters, count and refresh in a toolbar. Distinguish page navigation from filters.
- Use tables for comparable properties and evidence items for excerpts and sources. Give icons, values and actions fixed alignment slots.
- A field needs a useful label, input, and conditional help/error. Avoid several headings repeating the same instruction.
- Use recognizable identity and action cues where they help scanning, following the guidance below.
- Make the next action discoverable. Icon-only actions need accessible names and tooltips. Show shortcuts only when implemented.

Use spacing and surface changes before dividers. A field outline or table frame is functional; a bordered wrapper around another bordered wrapper usually is not. Create depth with an inset control, top-edge highlight, contact shadow, focused field or genuinely useful overlay. No diagrams or side rails added just to occupy space.

### Identity in controls

Use provider logos, profile images and purposeful icons throughout relevant controls, not only in page illustrations or summary cards. Carry identity through both the selected trigger and the open menu.

- **People and accounts:** LinkedIn/profile/account pickers should show the saved profile photo beside the name in the selected value and each option. Add a role, email or account label only when needed to distinguish choices. Reuse available image data; do not fetch or visit LinkedIn profiles merely to decorate a picker. Use initials when a photo is absent or fails. Never substitute an unrelated person's photo.
- **AI providers and models:** show the official provider mark with the provider/model name in selectors, menu items and credential choices. Use the model family's own mark when available, otherwise its provider mark. Keep the model name and relevant credential context readable. Avoid repeating the same logo twice within one option or replacing provider identity with a generic sparkle.
- **Other integrations:** carry the real service mark into destination, connection and integration selectors where recognition matters. Preserve brand colors and give marks a suitable backing surface in both themes.
- **Actions and sections:** use consistent stroke icons for recognizable actions, navigation and meaningful categories. Do not force an icon onto every label, sentence or secondary metadata item. Identity imagery identifies who or which service; action icons explain what happens.

Reuse existing Avatar, ProviderLogo, account selectors and Select/Combobox primitives. Keep image/icon slots aligned, with consistent sizes appropriate to density (often 16px for actions, 20–24px in compact selectors and 28–32px for person rows). Preserve full names through truncation/tooltips, accessible labels, keyboard selection and focus. Decorative images beside equivalent text should not repeat that text to screen readers. Review both the closed and open states, image loading/failure, and light/dark legibility. Restraint comes from omitting redundant marks, not from leaving useful identity out of controls.

## Color and themes

Keep the primary action color and define supporting roles. One accent on every badge, icon, state and action hides meaning.

Current Pipeline preferences:

- Dark: black canvas, near-black components, cyan primary. Amber for review/warnings or a clearly labeled category, red for errors/destructive actions, green for success, violet for a consistent category when useful. Restrained glow is allowed on primary actions and selected/live states. Avoid a large grey page wash.
- Light: white canvas, dark text, solid blue primary. Use deeper amber, red, green and violet for legible text/icons. No glow or colored shadow haze. Use neutral contact shadows and clear edges.
- One open work area unless a second pane supports simultaneous work. No instruction rail. Prefer tabs or action cards over loose text links.

Define background, border, icon, text, solid-fill and foreground tokens separately for each role and theme. A pale tint is not readable text. A dark-mode glow color is not automatically a valid light-mode icon. Do not ambiguously use a category color to mean an unrelated state. Keep text/icon cues so color is not the sole indicator.

Measure actual composited pairs: normal text at least 4.5:1, large text at least 3:1, meaningful control boundaries and state cues at least 3:1 against adjacent colors. A decorative quiet edge can be subtle only when another cue identifies the control. Palette checks alone do not establish full accessibility. Implementation proof also needs keyboard, focus, zoom and error states.

Hue rotations and golden-ratio formulas generate candidates. They do not guarantee perceptual balance, mathematically complementary hues, color-vision accessibility or WCAG contrast. Tune and measure the actual result.

## Motion and perceived quality

For motion-heavy sites or illustrations, read premium-site/references/quality-gates.md in the installed skill folder. Plan trigger, purpose, properties, timing/easing, exit and reduced-motion state. Consider shorter exits, near-full-size popovers, controlled squash/stretch, anticipation, follow-through and curved object transfers where useful. These are choices, not mandatory effects on every component. Hairline's hit-testing, rest-pose, occlusion and motion-clock rules remain local to its figures.

Motion should preserve continuity or acknowledge an action. Start ordinary popovers/dropdowns around 150–250 ms, with shorter exits and small travel or approximately 0.95-to-1 scale. A roughly 50 ms row stagger may suit first entry; bound the total duration and never replay a long cascade on refresh. Use restrained easing and interruptible transitions. No routine bounce or jiggling destructive dialogs. Honor reduced motion.

Match skeletons to final geometry. Preserve existing data during background refresh. Use tabular numerals for changing counts and times. Prevent layout shifts from badges, save labels and status changes. Show pending, saved, failure and retry states.

Optimistic writes need correct rollback. Undo requires actual reversibility. A visual redesign does not authorize new backend behavior, prefetch costs, command menus, shortcuts or idempotency systems. Reuse these when present; add them only when justified and in scope. Mobile tips do not override desktop-only work.

## Review

Inspect sparse and populated states within the requested design scope, and both supported themes when implementing. Check next-action clarity, hierarchy, spacing, readable color, aligned controls, clipping and repetition. Every visual element must earn its space. Remove slogans, filler help, duplicate headings, decorative metrics and invented evidence. Preserve saved user-authored content verbatim.

Separate correctness from design quality. No clipping, consistent gaps and passing contrast are necessary checks, not evidence of premium component design. Also assess whether the chosen component makes the content easier to understand and act on, whether depth distinguishes useful layers, and whether the result belongs beside the user's successful product surfaces. Do not declare a proposal successful solely because the mechanical checks pass.

For websites, additionally judge the authored component choice, relevance of visual assets and character specific to the business. Fewer borders, neutral buttons, oversized headings or an expensive hero asset do not establish quality by themselves. After a taste rejection, fix a consequential composition/component/asset decision before expanding; do not answer with another cosmetic variation.

Review native design screenshots after meaningful changes. For implementation, export exact values through the design tool and verify the actual desktop UI. Disclose unverified states. Read [reel-notes.md](references/reel-notes.md) for attributed source summaries and accessibility references; creator advice and product decisions are distinct.
