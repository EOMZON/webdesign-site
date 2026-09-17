# ZONDEV.TOP Ecosystem — Product Visual Redesign Exploration Master Brief

> Date: 2026-09-17  
> Scope: VISUAL PROTOTYPE / DESIGN EXPLORATION only  
> Status: exploration brief, no production implementation  
> Canonical file: `docs/analysis/2026-09-17-zondev-ecosystem-product-visual-redesign-exploration.md`

## 0. Core decision

The goal is **not** to make all ZON sites look the same.

The goal is to establish a recognizable, high-end, international **ZON Design Language**, while preserving the correct product personality for every site.

The ecosystem should feel related through typography discipline, spacing rhythm, state language, interaction quality, evidence treatment, and restraint — **not** through one universal background color, one card system, or one landing-page template.

### Non-negotiable instruction

**开目标模式完成所有风格尝试 每个三种随机风格**

Interpretation:

- For every target domain, generate **3 independent visual directions**.
- The 3 directions must be randomly sampled from the domain's **eligible style pool**, not randomly sampled from every possible style.
- No duplicate style family in the same 3-way set.
- Keep product facts, IA, data, functional scope, primary task, and copy hierarchy identical across the 3 directions.
- Change only visual language, composition, typography, density, color, surface treatment, spacing, product imagery, motion cues, and interaction presentation.
- Never blend the 3 styles into a compromise design.

---

# 1. Best-practice execution plan

## Phase 1 — Truth Lock

Before drawing anything, freeze the product truth for the target domain.

Lock:

- domain
- product role
- target audience
- primary task
- secondary tasks
- real data fields
- public/private/local/demo boundary
- key interaction states
- canonical product flow
- public evidence that may be shown
- data that must never be invented

Do not begin visual exploration while the product definition is still changing.

### Acceptance gate

A reviewer should be able to answer in under 10 seconds:

1. What is this product?
2. Who is it for?
3. What is the primary action?
4. What is private / local / demo / public?

If those answers are unclear, visual polish is not the next problem.

---

## Phase 2 — Shared ZON Design DNA

Define the small set of cross-product rules that should remain recognizable everywhere.

Shared:

- ZON wordmark treatment
- product name placement discipline
- value proposition hierarchy
- typography scale logic
- spacing rhythm
- 12-column desktop grid
- 1px hairline logic
- minimal-shadow principle
- semantic state language
- timestamp format
- footer language
- interaction state completeness
- accessibility and contrast discipline

Not shared by force:

- background color
- card radius
- hero composition
- imagery style
- density
- serif vs sans choice
- workspace vs editorial structure
- dark vs light mode
- illustration language

The system should feel like a family, not a cloned template set.

---

## Phase 3 — Style Atlas Expansion

Build a large style pool before assigning styles to products.

Each style must define:

- visual thesis
- palette behavior
- typography behavior
- composition rules
- surface treatment
- product imagery treatment
- motion / state treatment
- density
- best-fit product types
- anti-patterns

Do not define a style using only adjectives such as “premium”, “clean”, “Apple-like”, “futuristic”, or “editorial”. A usable style must have concrete compositional rules.

---

## Phase 4 — Eligibility Matrix

Every domain gets an eligible style pool.

A style is eligible only when it supports:

- the primary task
- the information density
- the interaction model
- the emotional tone
- the product's privacy / trust boundary
- the role of imagery vs interface

Examples:

- `music.zondev.top` may use cinematic, label, spatial gallery, audio instrument.
- `mermaid.zondev.top` should prioritize editor/workbench/technical styles.
- `healthai.zondev.top` should prioritize human atlas / evidence / longitudinal systems.
- `intro.zondev.top` should prioritize memoir / biography / quiet archive, not dense workbench UI.

Randomization happens **inside** this eligible pool.

---

## Phase 5 — Three-way Random Exploration

For each domain, produce 3 variants:

- **Variant 1 — Core-safe random**: randomly choose from the strongest product-fit styles.
- **Variant 2 — Adjacent random**: randomly choose a less-obvious but still valid neighboring style.
- **Variant 3 — Wildcard random**: randomly choose a challenging eligible style that tests the product's visual range.

Suggested weighting:

- 50% core-safe pool
- 30% adjacent pool
- 20% wildcard pool

The wildcard must still be product-valid. It cannot violate usability, data density, trust, or the primary task.

---

## Phase 6 — Compare Before Refining

Do not micro-polish the first direction immediately.

Review the 3 directions side by side using the same content and the same viewport.

Evaluate:

- product clarity
- product personality
- visual impact
- hierarchy
- interaction evidence
- information efficiency
- distinctiveness from generic SaaS
- ZON ecosystem recognizability
- feasibility as a real shipped product
- accessibility / contrast

Only after the 3-way comparison should one or two directions receive deeper pages and state exploration.

---

## Phase 7 — Stress Test the Selected Direction

A direction is not accepted from one beautiful hero screen.

For the selected visual system, test:

- default
- hover
- selected
- active
- loading
- empty
- error
- success
- offline
- disabled
- private / permission-required

For tools, test the actual workspace.  
For archives, test search/filter/detail.  
For media, test player/detail/collection.  
For personal systems, test history/review/restore states.

---

## Phase 8 — Final ZON Ecosystem Consolidation

After site-level winners are selected, consolidate only the elements that truly deserve ecosystem-level consistency:

- typography scale tokens
- spacing scale
- hairlines
- semantic colors for LIVE / PRIVATE / LOCAL / ARCHIVE / DEMO
- timestamp rules
- footer contract
- motion timing principles
- focus/hover/selected behavior
- accessibility baselines

Do **not** collapse the selected product personalities back into one universal theme.

---

# 2. Global ZON Design Contract

All ZON sites should use, when factually applicable:

- ZON wordmark
- product name
- one-sentence value proposition
- explicit primary action
- consistent typography scale logic
- consistent spacing rhythm
- 12-column desktop grid
- 1px hairline
- little or no shadow
- clear hover / active / selected / disabled states

Semantic states:

- `LIVE`
- `PRIVATE`
- `LOCAL`
- `ARCHIVE`
- `DEMO`

Time format:

- `Updated YYYY-MM-DD`

Quiet footer contract:

- `ZON`
- `Part of the ZON ecosystem`
- Product
- About / Context
- Source / GitHub when applicable
- All Projects

These elements must never overpower the product itself.

---

# 3. Public Data Contract

Use only real fields that exist for the product:

```text
site.name
site.domain
site.tagline
site.description
site.audience
site.productType
site.status
site.platforms
site.updatedAt
site.privacyBoundary

site.primaryAction
site.secondaryAction

site.capabilities[]
site.workflow[]
site.items[]
site.categories[]
site.tags[]

site.evidence[]
site.sourceLinks[]
site.relatedProducts[]
```

If a field has no real value, omit it.

Never invent:

- user counts
- conversion rate
- revenue
- growth percentage
- star ratings
- customer logos
- testimonials
- live activity
- fake analytics
- fake avatars
- fake KPIs

---

# 4. Visual control axes

Every style direction should explicitly decide these axes instead of relying on vague taste words.

## 4.1 Contrast

- high-contrast black / white
- low-contrast warm neutral
- tonal graphite
- paper / charcoal
- muted color field

## 4.2 Density

- sparse exhibition
- editorial medium-density
- professional workbench dense
- utility compact

## 4.3 Typography

- neo-grotesk
- Swiss grotesk
- serif + grotesk editorial pairing
- monospaced utility accent only
- display serif for cultural/archive contexts

Monospace should be used for code/data/state — not as a universal aesthetic shortcut.

## 4.4 Composition

- monumental object
- left narrative / right product evidence
- split workbench
- single continuous canvas
- timeline
- index / catalogue
- spatial fragments
- full-bleed media
- native utility panel

## 4.5 Surface

- flat hairline
- paper
- matte graphite
- native macOS
- glass only when functional
- translucent spatial layer only when hierarchy requires it

## 4.6 Imagery

Prefer:

- actual product UI
- real product state
- actual media / covers / motion
- meaningful body / diagram evidence
- synthetic demo data when privacy requires it

Avoid decorative stock imagery that cannot explain the product.

---

# 5. Expanded ZON Style Library

## Z01 — Precision Black / Mint

**Thesis:** technical luxury through restraint and exactness.  
**Palette:** near-black, graphite, off-white, semantic mint.  
**Typography:** Swiss/neo-grotesk; controlled large type; tight metadata.  
**Composition:** precise grid, strong baseline, deep negative space.  
**Surface:** 1px hairlines, no decorative shadow, minimal radius.  
**Imagery:** UI evidence or one controlled abstract product object.  
**Best for:** portfolio, registry, tool, system UI.  
**Avoid:** neon cyberpunk, glowing gradients, oversized marketing headlines.

## Z02 — Graphite Mono Instrument

**Thesis:** one-piece professional instrument.  
**Palette:** graphite tonal range, white, one site-specific semantic accent.  
**Typography:** neutral grotesk + mono for state.  
**Composition:** full-width working surface, compact control rail.  
**Surface:** matte, low-gloss, subtle elevation only for active layers.  
**Best for:** recorder, quota utility, CLI, motion tools, MIDI.

## Z03 — Ivory Swiss Utility

**Thesis:** crisp, rational, daylight precision.  
**Palette:** ivory, paper white, charcoal, one restrained accent.  
**Typography:** Swiss sans, numbered hierarchy, fine rules.  
**Composition:** modular grid without becoming card-wall SaaS.  
**Best for:** catalogue, archive, tool directory, prompt/skill index.

## Z04 — Warm Reference Manual

**Thesis:** a tool you trust like a well-made reference book.  
**Palette:** warm white, charcoal, sage / olive detail.  
**Typography:** serif headline + neutral grotesk body.  
**Composition:** index, section marks, marginal metadata, fine rules.  
**Best for:** skills, prompt, CLI, AI PM, toolkit.

## Z05 — Quiet Paper Biography

**Thesis:** person, continuity, practice.  
**Palette:** paper, ink, warm gray.  
**Typography:** literary serif with restrained sans metadata.  
**Composition:** biography fragments, timeline, long-practice notes, few objects.  
**Best for:** intro, diary, personal archive.  
**Avoid:** portfolio cards, KPI panels, tech badges.

## Z06 — Swiss Museum Archive

**Thesis:** a collection with curatorial authority.  
**Palette:** white / stone / black with collection coding.  
**Typography:** museum label precision.  
**Composition:** hierarchy by scale, accession-like metadata, deliberate blank space.  
**Best for:** all projects, research archive, motion catalogue.

## Z07 — Product Narrative Editorial

**Thesis:** explain product judgment through composed narrative, not marketing.  
**Palette:** warm neutral or monochrome.  
**Typography:** editorial serif + product sans.  
**Composition:** one claim + one piece of product evidence per viewport.  
**Best for:** portfolio, case studies, documentary tools, personal systems.

## Z08 — Spatial Product Gallery

**Thesis:** real product surfaces become exhibit objects.  
**Palette:** neutral black/ivory; accent comes from the product.  
**Typography:** minimal, low-noise.  
**Composition:** large product crops, floating fragments, controlled depth.  
**Best for:** flagship portfolio, music, motion, creative tools.  
**Avoid:** decorative 3D unrelated to the product.

## Z09 — Monumental Product Stage

**Thesis:** scale is the visual identity.  
**Composition:** one giant UI state / object dominates the viewport; text is secondary.  
**Best for:** strong product surfaces with distinctive UI states.  
**Avoid:** device-mockup advertising and random giant shapes.

## Z10 — Floating Interface Exhibition

**Thesis:** a product story assembled from a few meaningful interface fragments.  
**Surface:** controlled transparency and depth only for semantic layering.  
**Best for:** creative studio, explainer, biography video, cartoon, motion.

## Z11 — Pro Instrument Workbench

**Thesis:** dense, focused, professional, state-driven.  
**Palette:** neutral workspace with semantic state accents.  
**Composition:** tool rail, working canvas, properties/context pane, command bar.  
**Best for:** Excalicord, Creation, Mermaid, Goal, video production tools.  
**Avoid:** landing-page hero before workspace.

## Z12 — Native macOS Utility

**Thesis:** fast, glanceable, native-feeling utility.  
**Palette:** system-neutral light/dark.  
**Composition:** menu bar, compact inspector, utility window, immediate result.  
**Best for:** Cleaner, HTML Board, Token.  
**Avoid:** oversized dashboard and web SaaS chrome.

## Z13 — Command Registry

**Thesis:** task-first discovery with command-palette efficiency.  
**Composition:** prominent search/task input, ranked results, keyboard affordance, compact metadata.  
**Best for:** Skills, Prompt, CLI, Toolkit.  
**Avoid:** requiring users to remember exact item names.

## Z14 — Precision Terminal

**Thesis:** highly legible technical reference without hacker cliché.  
**Palette:** near-black, warm gray, semantic green/amber only where meaningful.  
**Typography:** mono for commands; sans for hierarchy.  
**Best for:** CLI, technical boards, dev utilities.  
**Avoid:** matrix rain, cheap neon, fake terminal noise.

## Z15 — Technical Blueprint

**Thesis:** structure and implementation become visual language.  
**Palette:** graphite / blueprint gray / off-white.  
**Composition:** grids, diagrams, state paths, annotated surfaces.  
**Best for:** Mermaid, Agent/AI workflow, Biography production, Motion Atlas.

## Z16 — Personal Ledger Instrument

**Thesis:** history, recall, trust, and ownership.  
**Palette:** black/yellow, warm paper, or monochrome depending variant.  
**Composition:** capture first, then timeline/search/review.  
**Best for:** Money, Diary, goal/history systems.  
**Avoid:** investment dashboard language.

## Z17 — Cinematic Culture

**Thesis:** cultural object first, interface second.  
**Palette:** deep charcoal, ivory, restrained cultural accent.  
**Typography:** oversized editorial type with disciplined cropping.  
**Imagery:** covers, movement, stills, track/scene evidence.  
**Best for:** Music, Latin Dance, Biography, Remotion.  
**Avoid:** nightclub neon and excessive glow.

## Z18 — Independent Label Archive

**Thesis:** record-label seriousness with a personal archive feel.  
**Composition:** release objects, track lists, liner notes, persistent player.  
**Best for:** Music.  
**Avoid:** generic Spotify clone.

## Z19 — Documentary Editorial

**Thesis:** source → evidence → narrative.  
**Composition:** source citation visible beside timeline/script/media output.  
**Best for:** BiographyAI, Board, research-driven content tools.

## Z20 — Soft Human Atlas

**Thesis:** body + time + evidence, calm and trustworthy.  
**Palette:** warm white, stone, muted indigo/sage/cyan.  
**Composition:** body map, evidence drawer, longitudinal timeline.  
**Best for:** HealthAI.  
**Avoid:** hospital-blue SaaS, doctor avatar, diagnosis theatre.

## Z21 — Longitudinal Evidence System

**Thesis:** meaning emerges from change over time.  
**Composition:** timeline, repeated observations, linked evidence, uncertainty states.  
**Best for:** HealthAI, Diary, research archive, goals.

## Z22 — Calm Personal System

**Thesis:** quiet, durable everyday software.  
**Palette:** pearl / warm gray / muted cyan or sage.  
**Composition:** simple surfaces, explicit ownership, low cognitive load.  
**Best for:** Money, Goal, DreamGoal, TextPlayer.

## Z23 — Black / Violet Movement Lab

**Thesis:** body and rhythm are the primary visualization.  
**Palette:** black, graphite, violet, off-white.  
**Composition:** full-body pose / silhouette, beat timing, correction cue, countdown.  
**Best for:** Latin Dance.  
**Avoid:** instructor-card course homepage.

## Z24 — Rhythmic Choreography

**Thesis:** time, direction, weight shift, and repetition form the layout.  
**Composition:** sequenced frames, beat lines, spatial motion traces.  
**Best for:** Latin Dance, Motion Atlas.

## Z25 — Audio Instrument

**Thesis:** audio state is visible before text.  
**Composition:** waveform / playhead / timer / track state / persistent player.  
**Best for:** Record, TextPlayer, MIDI, Music.  
**Avoid:** decorative waveform unrelated to playback state.

## Z26 — Bauhaus Music Utility

**Thesis:** musical structure through proportion, geometry, and type.  
**Palette:** mostly monochrome with one strong controlled accent.  
**Best for:** MIDI, notation, compact music experiments.  
**Avoid:** retro pastiche without functional purpose.

## Z27 — Sophisticated Playful Lab

**Thesis:** one joyful interactive object inside a disciplined system.  
**Palette:** neutral base + one vivid accent.  
**Composition:** large central interaction, immediate feedback, share/export result.  
**Best for:** NameLab, Games, consumer experiments.  
**Avoid:** childish illustration overload.

## Z28 — Soft Spatial Consumer

**Thesis:** approachable consumer interaction with premium spatial hierarchy.  
**Palette:** pearl, soft stone, muted chromatic gradients only when meaningful.  
**Best for:** NameLab, DreamGoal, personal exploration products.

## Z29 — Storyboard Production Studio

**Thesis:** sequence and continuity are visible in the workspace.  
**Composition:** scene rail, storyboard frames, character/source panel, production state.  
**Best for:** Cartoon, BiographyAI, Remotion.

## Z30 — Temporal Journal

**Thesis:** time continuity is the interface.  
**Composition:** date spine, daily entry, previous/next, weekly aggregation, evidence markers.  
**Best for:** Diary, personal review, archive.

## Z31 — Knowledge Atlas

**Thesis:** relationships between concepts are more important than a flat list.  
**Composition:** map/index hybrid, topic clusters, pathways, source context.  
**Best for:** AIPM, Board, All Projects, Skills when discovery is conceptual.

## Z32 — Minimal Monochrome Journey

**Thesis:** reflective progression with almost no interface chrome.  
**Palette:** black/white/stone.  
**Composition:** one question / one reflection / one transition per viewport.  
**Best for:** DreamGoal, Intro, reflective personal systems.

---

# 6. Product archetype → style pools

## Identity / Portfolio

Core: `Z01 Z07 Z08 Z09`  
Adjacent: `Z03 Z06 Z10`  
Wildcard: `Z17 Z32`

## Archive / Catalogue / Registry

Core: `Z03 Z04 Z06 Z13 Z31`  
Adjacent: `Z01 Z14 Z30`  
Wildcard: `Z08`

## Professional Tool / Workspace

Core: `Z11 Z01 Z02 Z14 Z15`  
Adjacent: `Z12 Z10`  
Wildcard: `Z09`

## Personal System / Ledger

Core: `Z16 Z22 Z30 Z21`  
Adjacent: `Z04 Z01`  
Wildcard: `Z08`

## Music / Audio

Core: `Z17 Z18 Z25 Z02`  
Adjacent: `Z08 Z26 Z30`  
Wildcard: `Z09`

## Human / Health / Body

Core: `Z20 Z21 Z22`  
Adjacent: `Z03 Z07 Z24`  
Wildcard: `Z08`

## Movement

Core: `Z23 Z24 Z17`  
Adjacent: `Z20 Z25`  
Wildcard: `Z09`

## Creative Production

Core: `Z11 Z10 Z29 Z15`  
Adjacent: `Z17 Z08`  
Wildcard: `Z27`

## Consumer Playful

Core: `Z27 Z28 Z03`  
Adjacent: `Z26 Z32`  
Wildcard: `Z17`

---

# 7. Domain eligibility map

Use this map for random 3-style sampling.

```text
zondev.top          → Z01 Z07 Z08 Z09 Z10 Z03
allprojects          → Z06 Z03 Z04 Z31 Z01 Z08
intro                → Z05 Z32 Z07 Z30 Z22 Z08
money                → Z16 Z22 Z01 Z04 Z11 Z08
skills               → Z04 Z13 Z31 Z03 Z01 Z14
excalicord           → Z11 Z01 Z10 Z02 Z09 Z15
music                → Z17 Z18 Z25 Z08 Z30 Z09
board                → Z04 Z06 Z31 Z14 Z01 Z19
diary                → Z30 Z05 Z16 Z22 Z07 Z32
creation             → Z11 Z10 Z07 Z15 Z01 Z29
healthai             → Z20 Z21 Z22 Z03 Z07 Z08
record               → Z25 Z02 Z11 Z22 Z01 Z30
latindance           → Z23 Z24 Z17 Z20 Z25 Z09
prompt               → Z04 Z13 Z03 Z14 Z31 Z01
mermaid              → Z11 Z15 Z02 Z03 Z01 Z14
cli                  → Z14 Z04 Z13 Z01 Z03 Z15
midi                 → Z25 Z26 Z11 Z02 Z17 Z03
motion               → Z08 Z24 Z10 Z01 Z15 Z09
remotion             → Z17 Z29 Z10 Z08 Z11 Z01
goal                 → Z22 Z21 Z11 Z30 Z04 Z01
namelab              → Z27 Z28 Z03 Z32 Z07 Z26
biographyai          → Z19 Z29 Z17 Z10 Z15 Z07
cartoon              → Z29 Z10 Z27 Z17 Z11 Z08
dreamgoal            → Z32 Z28 Z22 Z05 Z07 Z30
games                → Z27 Z17 Z26 Z08 Z03 Z02
aipm                 → Z04 Z31 Z03 Z01 Z06 Z14
toolkit              → Z03 Z04 Z13 Z06 Z11 Z31
textplayer           → Z25 Z22 Z02 Z03 Z30 Z17
htmlboard            → Z12 Z02 Z14 Z03 Z11 Z01
token                → Z12 Z02 Z01 Z14 Z03 Z22
```

Legacy/consolidation domains should not receive a fresh brand system. They may only receive Archive / Redirect / Internal Utility / Migration-state visuals.

---

# 8. Rendering protocol

For every requested domain:

## Desktop baseline

- 1440 × 900
- complete first viewport
- beginning of next section visible
- site name fully legible
- primary action obvious
- enough real product content to identify the product without explanation

## Mobile when needed

- 390 × 844
- only after desktop direction is coherent
- must preserve task priority, not merely stack desktop blocks

## Same-content rule

Across the 3 variants:

- same data
- same item count
- same labels
- same IA
- same functions
- same primary task
- same privacy boundary

Do not improve one variant by giving it more content or better product evidence.

---

# 9. Tool-page rule

Tool-like domains must show the real working surface immediately.

Examples:

- Excalicord → canvas / scene rail / teleprompter / reference / recording controls
- Mermaid → editor + live preview
- Record → waveform / timer / transcript / state
- Creation → signal → topic → evidence → draft → QA → result
- Goal → goal tree / alignment / kanban / editor / review

Do not generate a beautiful marketing landing page while hiding the actual tool below the fold.

---

# 10. Product-image rule

A product image must do at least one of these:

- demonstrate the primary task
- reveal a meaningful system state
- explain a workflow transition
- show a distinctive product surface
- communicate time/body/audio/media evidence

If an image does none of these, it is decoration and should be removed.

---

# 11. Interaction-state completeness

Every product direction must account for:

```text
default
hover
selected
active
loading
empty
error
success
offline
disabled
private / permission-required
```

The static prototype does not need to show all states simultaneously, but the design language must make them plausible and consistent.

---

# 12. Quality bar

The result must feel:

- high-end
- international
- restrained
- product-real
- typographically disciplined
- visually distinctive
- interaction-aware
- feasible to implement

Reject:

- generic SaaS
- giant gradient orb
- meaningless glassmorphism
- equal-weight card wall
- icon wall
- logo wall
- fake KPI
- fake analytics
- fake testimonial
- fake avatar
- excessive shadow
- excessive radius
- dashboard-for-everything
- magazine collage
- decorative visual impact that harms task efficiency

---

# 13. Review rubric

Review each generated variant from 1–5 on:

1. Product clarity
2. Primary-task clarity
3. Product personality
4. Visual impact
5. Hierarchy
6. Real interaction evidence
7. Information efficiency
8. Distinctiveness from generic SaaS
9. ZON-family recognizability
10. Implementation plausibility
11. Accessibility / contrast
12. State-system credibility

Do not choose a winner only because it is the most dramatic image.

---

# 14. Recommended exploration sequence

Do not generate all domains blindly in one undifferentiated batch.

Recommended sequence:

### Batch A — ecosystem anchors

- zondev.top
- allprojects.zondev.top
- intro.zondev.top

### Batch B — professional instruments

- money.zondev.top
- skills.zondev.top
- excalicord.zondev.top
- creation.zondev.top
- mermaid.zondev.top

### Batch C — culture / media / movement

- music.zondev.top
- record.zondev.top
- latindance.zondev.top
- midi.zondev.top
- motion.zondev.top
- remotion.zondev.top

### Batch D — archives / knowledge

- board.zondev.top
- diary.zondev.top
- prompt.zondev.top
- cli.zondev.top
- aipm.zondev.top
- toolkit.zondev.top

### Batch E — human / reflective / personal

- healthai.zondev.top
- goal.zondev.top
- dreamgoal.zondev.top
- textplayer.zondev.top

### Batch F — creative / playful / utility

- namelab.zondev.top
- biographyai.zondev.top
- cartoon.zondev.top
- games.zondev.top
- htmlboard.zondev.top
- token.zondev.top

This order allows the ecosystem anchors to establish the shared DNA before the more specialized visual personalities are refined.

---

# 15. Master prompt contract

Use this document as the authoritative visual exploration contract.

Canonical branch URL:

`https://github.com/EOMZON/webdesign-site/blob/docs/zondev-ecosystem-visual-exploration-20260917/docs/analysis/2026-09-17-zondev-ecosystem-product-visual-redesign-exploration.md`

The execution prompt should always:

1. Read this file completely.
2. Select the target domain.
3. Lock product facts first.
4. Read the domain eligibility pool.
5. Randomly choose 3 non-duplicated styles from that pool.
6. Generate 3 independent 1440×900 high-fidelity visual prototypes.
7. Keep data / IA / functions identical across the 3.
8. Do not generate code.
9. Do not merge the styles.
10. Do not invent facts or metrics.
11. Prefer actual product state over landing-page decoration.
12. Include enough product evidence that the product is understandable without explanation.

---

# 16. Short execution prompt

```text
开目标模式完成所有风格尝试 每个三种随机风格。

完整读取并严格遵守：
https://github.com/EOMZON/webdesign-site/blob/docs/zondev-ecosystem-visual-exploration-20260917/docs/analysis/2026-09-17-zondev-ecosystem-product-visual-redesign-exploration.md

目标 DOMAIN：<DOMAIN>

先锁定该 DOMAIN 的真实产品定位、受众、Primary Task、真实数据、隐私边界和状态，再从文档规定的 eligible style pool 中随机抽取 3 个互不重复的风格。

为同一个 DOMAIN 生成 3 套彼此独立的 1440×900 高保真视觉设计：
- 信息架构完全一致
- 数据完全一致
- 功能完全一致
- 页面模块完全一致
- 只改变视觉语言、composition、typography、density、color、surface、spacing、product imagery 与 interaction presentation

三套不要混合，不要折中。
不要生成代码。
不要虚构数据、KPI、用户、Logo、testimonial 或实时状态。
工具型产品必须优先展示真实 workspace / interaction state，不要先做营销 Landing Page。
每版都必须让人不看说明就能理解这个产品是什么、主要做什么、下一步该点哪里。
```
