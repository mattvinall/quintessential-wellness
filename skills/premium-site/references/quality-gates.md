# Quality and motion gates

## Reference analysis

Study actual rendered states. Describe heading measure/weight, component proportions, density, surface hierarchy, image crop, foreground/background relationship, state transitions and action discoverability. A reference is evidence of taste, not a layout to clone.

Task example: the user supplied [Valar Agents](https://www.valaragents.ai/) on 3 December 2026. Browser inspection showed serif display typography, restrained white/black navigation/actions, an intense blue visual plane, white foreground agent/workflow demonstrations and progressive workflow states. The transferable lesson is that the visual explains a service and has deliberate material contrast. Its metrics, clients and capabilities are not evidence for the user's business. This observation is not a universal style requirement.

## Representative-view gates

- **Composition:** deliberate focal point, content-appropriate proportions and reading path. A big headline plus a box is not automatically a composition.
- **Components:** purpose-built for the content and decisions; meaningful identity, controls, states and evidence. Not repeated generic wrappers.
- **Material:** relevant subjects/crops, real or honestly labeled examples. Depth separates useful layers.
- **Character:** a recognizable idea specific to the business. Neutral buttons, consistency, a serif word or expensive asset alone do not establish it.
- **Craft:** resolved typography, aligned slots, considered spacing/radii, readable states and deliberate overlaps.
- **Evidence:** claims are sourced and samples do not imply live execution.
- **Intensity:** the requested level is honored without lowering craft. A quiet page still has a resolved visual idea; an expressive one earns its effects. Use [visual-craft.md](visual-craft.md) for the scene and motion decisions.
- **Motion proof:** when motion is part of acceptance, inspect the sequence rather than only its still frames. Check the resting composition and quiet/reduced-motion state as well as playback; mark native-only storyboards as planned behavior.

After rejection change a consequential component, composition or asset decision before extending it. Hue changes and extra shadows are not that change.

## Ten motion lessons

From the supplied [David Feldman reel](https://www.instagram.com/reel/DgJO_e6tVkF/), visually checked with the transcript on 3 December 2026. These are starting points, not universal constants.

1. Approximately 50ms row stagger can establish entry order; bound the whole gesture.
2. Start ordinary dropdowns around 150–250ms.
3. Dismissal is generally faster than entrance.
4. Popovers enter near full size, around 0.95, rather than from zero.
5. Controlled squash/stretch can give a toggle physicality without moving its target.
6. Small anticipation can prepare a deliberate motion; never delay routine input.
7. Content may settle just after its container, preserving legibility.
8. A meaningful object transfer may follow a natural arc.
9. Deliberate acceleration/deceleration suits movement; choose easing by the task.
10. Keep ordinary/destructive UI steady; reserve bounce for appropriate delight.

Use existing motion tokens when present. Plan trigger, purpose, properties, timing/easing or spring, exit, interruption and reduced-motion state. Prefer interruptible transforms/opacity to layout animation. Keep focus and hit regions stable. Static Paper frames do not prove motion.

Hairline additionally requires stable rest/target hit testing, distance-based stagger, clamped reach, a composed rest pose, correct occlusion and loops sleeping offscreen. Its discrete scene-selection timing and continuous springs are not menu timings. Its line-only highlighting is local to that illustration language.

## Separate the verdicts

1. Behavior: the action works, states are honest and failure recovers.
2. Accessibility: contrast, semantics, keyboard, focus, zoom and reduced motion.
3. Visual craft: hierarchy, identity, component fit, readability and resolved layers.
4. Art direction: memorable, coherent and suited to the business and audience.

A pass on one is not a pass on the others. A static linter, palette check, test suite or build does not alone prove the page works or feels designed. Name untested states precisely.

Report which visible components and effects were actually built, demonstrated or only specified. Library discovery and successful retrieval are sourcing facts, not evidence that the final artifact uses that material. A whole-page screenshot cannot establish animation quality, keyboard behavior or runtime performance.

The nine-pass review is adapted from [Damir Sokolovsky's Unslop](https://github.com/heydamir/unslop), CC BY 4.0. This workflow adds orchestration, native-design checkpoints and separate proof gates. It does not make that skill's exact token choices universal.

