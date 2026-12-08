# Component quality and the rejected redesign anti-pattern

Grounding: the user's Pipeline Settings design feedback, 1 December 2026. These are product-specific quality references and a reusable failure lesson, not a universal visual style or permission to add features.

## The failure to avoid

The rejected Knowledge Base and Team Members proposals repeated headings, text fields, neutral outlined buttons and generic containers across many tabs. Later variants added shadows and inset tabs while leaving the same weak composition. Large numbers of dark/light artboards and successful spacing checks did not improve the component choices.

Recognize this failure before extending a design:

- Saved content is presented as a form even when the user mainly needs to read, inspect or choose.
- Every operation becomes an equally weighted secondary button. Related navigation and repeated edit/remove actions crowd the work.
- Color is reduced to a primary button and green status text. Meaningful category icons, selected surfaces, review states and existing identities disappear.
- Icons are omitted or replaced by text glyphs. Available provider marks, profile images and agent artwork are absent from the controls where they identify the subject.
- Depth consists of adding a border and shadow to the same generic wrapper. The page has no useful distinction between canvas, content, inset controls and active overlays.
- Coverage expands before the direction earns comparison with the references. The agent restates principles instead of demonstrating them in the artifact.

The correction is to reconsider the content model and interaction, then compose suitable existing primitives. More polish on an unsuitable component is insufficient.

## What good looks like in Pipeline

**AI model picker:** provider identity on the left, models on the right, and Subscription/API key tabs separate connection methods. A star is a distinct favorite action, with a Favorites view for reuse. Selected and favorite are different states. The structure handles several related decisions in one compact component. Reuse the actual `ModelMenu`, `ChatModelMenu`, `ProviderLogo` and favorites behavior where applicable. Do not copy model names from a screenshot, add favorites to unrelated content, or assume subscription options exist in every caller.

**Agents:** existing bot characters, saved names and profile artwork make the responsible teammate recognizable. Role and category color, compact identity rows and layered controls support recognition. Reuse `AgentCharacter`, `SourceBotAvatar` and saved-image fallbacks. Preserve human member identity separately from bot identity. Do not invent public teammates or use internal stages as new roles.

**Signals:** readable evidence cards, aligned tracker rows, source marks, selected edges and labeled semantic states make different content types scannable. Small contextual actions serve the item. Borrow the content and state hierarchy, not every action or badge.

**Workflows:** icon tiles identify operations, surface levels distinguish the active inspector from the canvas, and outcome rows and approval callouts explain consequences. A next-step action card combines identity, purpose and navigation without a pile of secondary buttons. Copy the compositional judgment into Settings, not the workflow graph or an unnecessary inspector rail.

For Knowledge Base, evaluate an accordion for FAQs and objections, resource cards or rows for assets, evidence/approval cards for proposed changes, and focused editing states for changes. Use actual agent identity where the content names its consumers. Provider marks belong where a real provider or connection is represented, not as decoration on unrelated answers. Team Members needs real person identity, clear roles, contextual actions and understandable permission controls.

## Before extending the direction

Inspect the representative screen beside the selected references. Can the user recognize the subject, understand the saved content, distinguish current state and find the next action without reading repeated instructions? Are component choices, iconography, identity, color and useful layering visibly present? If the answer is no, revise that screen before generating more variants. Maintain one component language across pages while letting each content type determine its appropriate composition.
