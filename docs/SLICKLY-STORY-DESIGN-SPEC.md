# Slickly cinematic story — design and verification spec

## Experience goal

Tell a short, emotionally legible product story: a student prepares late at night, opens a laptop and discovers Slickly, joins an interview, uses Slickly to keep useful context organised, receives an offer, and celebrates. The visual tone is cinematic and optimistic, with a distinct sense of depth and "aura" rather than a generic SaaS feature carousel.

## Scene contract

| Scene | Narrative beat | Visual witness | Source |
|---|---|---|---|
| 01 | Late-night goal | Student, desk, closed laptop, interview reminder | `web/story.js` — `data-story-scene="0"` |
| 02 | Opens laptop and Slickly | Rising laptop lid, luminous Slickly mark, floating workspace label | `web/story.js` — `data-story-scene="1"` |
| 03 | Interview | Candidate and interviewer in a call interface | `web/story.js` — `data-story-scene="2"` |
| 04 | Slickly in the flow | Layered workspace, notes, context and follow-up cards | `web/story.js` — `data-story-scene="3"` |
| 05 | Offer and celebration | Offer card, celebratory pose and animated confetti | `web/story.js` — `data-story-scene="4"` |

## Design principles

- **One clear visual idea per scene.** Avoid repeating the same card-and-gradient composition.
- **Layered atmosphere.** Use practical light, glow, depth, gentle parallax, a restrained light sweep and a dark cinematic stage to create a memorable "aura".
- **Motion with intent.** Transitions communicate a scene change; character, UI and celebration motion support the narrative.
- **User control.** Chapter buttons, previous/next controls, pause, keyboard arrows, wheel and touch navigation remain available.
- **Respect reduced motion.** Disable decorative motion and preserve a readable still state when the user requests reduced motion.
- **Progressive enhancement.** Three.js is an enhancement; the illustrated story remains the fallback.
- **Responsive by design.** Keep chapter controls scrollable and touch-friendly on narrow screens.

## Implementation traceability

- Scene orchestration, SVG fallback, Three.js scenes, wheel/touch navigation: `web/story.js`.
- Stage atmosphere, lighting, responsive chapter controls and reduced-motion styles: `web/story.css`.
- Build and source-level regression assertions: `scripts/test-cinematic-story.js`.
- Cross-platform packaged-app smoke tests: `.github/workflows/release.yml`.

## Acceptance checks

1. The five story scenes are present and ordered.
2. The story auto-advances and supports pause, previous/next, chapter selection, keyboard, wheel and touch.
3. Three.js can enhance the scene without making the fallback disappear when the module fails.
4. The stage adds pointer parallax only on fine pointers and never when reduced motion is requested.
5. Narrow layouts keep navigation reachable without horizontal page overflow.
6. The Vercel static build and source regression suite pass before merge.
7. Packaged-app smoke tests distinguish a headless CI runner limitation from an actual process crash.

## Reference-tool use

The supplied repositories are treated as design and engineering references, not runtime website dependencies:
- Emil Kowalski's skills: interaction and motion craft.
- Impeccable: critique, audit, animation, delight, polish and responsive hardening.
- Taste Skill: distinctive visual direction and non-template composition.
- Framelink Figma Context MCP: design-context workflow when a source Figma frame and authorized token are available.
- Microsoft Playwright MCP: browser-level interaction and responsive QA workflow when the MCP server is connected.
- clayers: structured requirements and source-to-test traceability, reflected in this scene contract.

No Figma token or Figma source file was supplied, and the MCP servers are not bundled into the production site. They are development-time references/tools, not dependencies that a visitor's browser needs.
