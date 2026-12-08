# Visual craft at different intensities

Use this when setting art direction, planning a major graphic, or deciding how much motion the brief needs. These are decision aids, not mandatory page structures, tool stacks or effect quotas.

## Separate the two choices

Choose the graphic treatment independently from the motion treatment. A detailed static workflow can be richer than an animated generic card grid.

**Graphic richness** can be typographic/editorial, diagrammatic/illustrative, or dimensional/scene-led. Choose the material that best shows the actual subject. None is a quality ranking.

**Motion level** can be:
- **None:** composed stills and instantly updated states. No ornamental movement.
- **Feedback:** hover, focus, selection and necessary UI transitions; the page stays still at rest.
- **Narrative:** bounded sequences that explain a process, change or handoff. Add ambient movement only when it earns its attention and performance cost.

Useful profiles combine them, but can be mixed:

| Profile | Character | Typical treatment | What still proves craft |
|---|---|---|---|
| Quiet | Assured, precise, calm | Strong type, exact crop, one resolved static specimen or diagram, subtle material, none or feedback motion | Distinctive hierarchy, subject-specific visual, optical alignment, well-designed states |
| Expressive | Tactile, memorable, clear | Custom illustrated or dimensional scene, controlled overlaps and lighting, selected narrative motion | Meaningful visual story, legible layers, coherent transitions, strong resting frame |
| Cinematic | Immersive, staged | Hero-scale scene, coordinated arrival, scroll-directed chapters where warranted | Continuity between scenes, stable controls, useful pacing, bounded cost and complete still/reduced-motion version |

With an unspecified intensity, do not assume maximal animation. Use a subject-specific visual with feedback motion as a working assumption. A reference admired for its workflow effects is a signal to explore that visual craft, not permission to copy every loop or introduce a blocking loader. When the user says "less flashy," first reduce travel, repetition, simultaneous motion and decorative layers. Retain the useful graphic, material quality, typography and composition.

## Design a scene, not an effects inventory

Before making a lead graphic, name its subject, the thing the visitor should understand, its resting composition and any meaningful change. Describe foreground, working plane and background only where they serve a role. Keep the offer and main action legible without waiting for animation.

Select techniques by job:

| Technique | Useful job | Common failure |
|---|---|---|
| Layered work specimen | Show an actual deliverable, handoff or sequence | Stacks of empty rectangles or an invented dashboard |
| Workflow graph | Explain inputs, transformation, branches, human judgment and outputs | A generic network with meaningless nodes or signals |
| Drawn routes or traveling markers | Establish direction, dependency or progress through an illustrative sequence | Perpetual racing lights that imply real execution |
| Dimensional nodes and perspective | Separate stages, focus or ownership in a spatial composition | Bevels, tilt and rotation on every component |
| Lighting, gradients, transparency and shadows | Establish material and distinguish depth planes | Glow behind unrelated objects, low contrast glass, diffuse shadows everywhere |
| Icons and real tool marks | Make action, object or integration recognizable | Icon tiles as decoration, invented partnerships, a logo wall with no evidence |
| Object/state transitions | Explain a result appearing, an item moving or a choice changing the scene | Random stagger, float and bounce with no relationship to the work |
| Scroll-directed sequence | Reveal a complex explanation in digestible stages | Hijacked scroll, long pinned blank space or content available only mid-animation |

For a service business, show plausible work, artifacts and delivery relationships. Do not turn the offer into an imaginary SaaS product. A hypothetical scene should be labeled as an example and must not display fake live activity, guaranteed outcomes or fabricated measurements. Different services may need different visual metaphors while sharing a consistent material and motion language.

A major graphic should pass the deletion test: removing it loses a useful explanation or a defining piece of character. If it does not, improve the concept before adding animation or generated assets. Do not force a graphic into every section; quiet passages give important scenes room to work.

## Motion as a designed sequence

For meaningful motion, specify trigger, purpose, start/rest/end states, duration and easing, overlap/order, replay/exit/interruption and reduced-motion behavior. Use the timing guidance in [quality-gates.md](quality-gates.md) as a starting point, not a fixed score.

An arrival can connect a brand motif to the hero through shared geometry, material or direction. A loader is optional, not a premium prerequisite. Distinguish an intro from actual loading: do not invent percentage progress, block ready content to complete a theatrical timer, or replay an intro on every route. If an intro is chosen, consider first/repeat visits, readiness, skip, failure and reduced motion. Never leave navigation or the main action dependent on the sequence completing.

Let the diagram's sequence follow the explanation: input arrives, a relevant step responds, an output moves, an exception routes to a person. Avoid making every node pulse at once. In a quiet version, retain the complete diagram and change only the selected state. In an expressive version, a bounded replay may demonstrate the sequence; ambient loops need a reason, an offscreen pause and a pause control when appropriate.

Keep pointer targets and focus stable. Prefer interruptible transforms and opacity for UI; use appropriate vector, canvas or 3D techniques for the scene rather than forcing a whole graphic into layout animation. Define an offscreen/hidden-tab stop and dispose of listeners/renderers. Judge performance on the target device class when implementing; do not claim that a static frame proves smoothness.

## Representative proof

Build the hero and the hardest distinctive scene before repeating the design language. Inspect the actual rendered artifact against these questions:

1. Does the graphic show the client's subject and support the desired decision?
2. Is its resting frame composed and legible, without an animation hiding weak artwork?
3. Do material, lighting, crop, type, icons and control treatment belong to one direction?
4. Does each moving part have a purpose, and is the combined pacing comfortable?
5. Does the quiet or reduced-motion version preserve the explanation and visual quality?
6. Was the requested sequence actually exercised, including a useful state change, interruption and replay where applicable?

When judging against a moving reference, inspect its arrival, settled scene and relevant transitions. Record a short sequence or sample frames when tools permit; also inspect the sequence itself, because a contact sheet cannot establish continuous pacing. Do not infer hover response from a screenshot, a 3D engine from appearance, or execution from static source. Use focused reverse engineering when requested and keep unknowns visible.

For Paper-only output, keep type, controls, diagram labels and geometry editable where supported. A raster render may be a deliberate asset, but must not replace the entire editable design. Use keyframes/storyboards for planned behavior. If animation quality is part of acceptance and cannot be demonstrated in the permitted format, name that gap rather than expanding scope or claiming success.

## Scale down without losing quality

For example, an expressive branching workflow can become a precise static diagram with one selected path, the same carefully lit nodes and complete labels. A cinematic hero can become one excellent still with the same crop and typography. An orbit of integrations can become a composed arrangement showing the actual connections. These preserve the idea; replacing them with equal-sized feature cards does not.

Restraint removes unnecessary effects, not the design work. Rejection for generic composition requires a changed composition, component or graphic concept. It is not resolved by changing hue, turning every link into a pill, adding stock icons or increasing animation volume.
