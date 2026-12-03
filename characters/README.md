# Human character library

The original Umto human artwork is now in editable SVG source files and component-specific renderer scripts. The studio and Little Panth stories share this library.

| Component | Editable source |
|---|---|
| Base face | heads/base.svg |
| Head proportions | heads/profiles.js |
| Hair (80 styles) | hairstyles/*.svg (front and back groups) |
| Ears | ears/*.svg |
| Mouth shapes / visemes | mouths/renderer.js (shared natural mouth styles and speech cues); mouths/*.svg (generated natural reference poses) |
| Eyes / gaze | eyes/renderer.js (procedural) |
| Eyebrows | eyebrows/*.svg |
| Noses | noses/*.svg |
| Turbans, dumalla, patka | turbans/*.svg, patkas/*.svg |
| Hijabs and chunnis | hijabs/*.svg, chunnis/*.svg |
| Other head coverings | headwear/*.svg |
| Beards and moustaches | beards/*.svg, moustaches/*.svg |
| Hand gestures | hands/*.svg; hands/renderer.js |
| Arms and joints | arms/renderer.js |
| Legs | legs/renderer.js |
| Full body and proportions | bodies/renderer.js |
| Garments, skirts, trousers | clothing/renderer.js |
| Shoes and jutti | shoes/*.svg |

## Edit and preview

1. Open a source SVG in Inkscape, e.g. `inkscape characters/hairstyles/indianTwinBraids.svg`.
2. Preserve the registration coordinates, group IDs, path IDs and existing rig attributes. Edit the geometry inside the source groups, not the outer wrapper. Shared preview defs are not imported into the character.
3. From the repository root, run `node characters/build-assets.cjs` to regenerate the single runtime bundle `characters/artwork.js`. It is tracked in Git so the studio works offline and does not make hundreds of network requests.
4. Refresh the studio. Commit the edited SVG and regenerated artwork.js together. Run `node characters/build-assets.cjs --check` to detect stale artwork.

Do not edit artwork.js directly: it is generated from manifest.json and the SVG files. Add new files to manifest.json when adding new asset variants. Some selectors and preset names also live in studio-core.js and studio-ui.js.

## Premium Toon visual standard

Premium Toon uses bold ink contours, flat skin and hair colours, and a single hard-edged shadow on clothing. Larger white eye shapes, distinct pupils and simpler mouths keep expressions legible in wide shots. The art retains each character's selected colours, head shape, wardrobe and feature settings. Speech and blinking use the shared character rig across front, three-quarter and profile views.

## Visual style presets

Choose **Visual style** beneath the camera in Character Studio or in the selected human character's Properties in Timeline Studio. The selection is saved per character appearance or timeline actor. All styles share the rig's body geometry, joints and speech timing. Legacy projects default to Premium Toon.

| Style | Artwork |
|---|---|
| Premium Toon | Round eyes, bold black ink and a single hard-edged garment shadow |
| Cinematic Toon | Warm key light, deep cool shadows and a narrow blue rim on the same side of faces, hair and clothing |
| Clear Line | Fine, even outlines, solid garment colours and almond-shaped eyes with defined irises |
| Sunday Comics | Heavy ink, cream eye whites, cheek hatching and warm two-tone shading |
| Physical Comedy | Asymmetric eyes and brows, a rounder nose and wider mouth shapes for reactions |

## Rig contracts

- Head registration uses the shared 1254-unit coordinate system. Hair and headwear use the original local crown registration. Preserve front/back artwork groups.
- Hand contours are open paths from (-26,0) to (26,0). They are joined to the articulated forearm; do not close the outline or change its wrist endpoints.
- Headwear uses the existing palette sample #5a4f91 and derived shades; hairline #392b25 is replaced by the selected hair colour. Beard/moustache sample #4e362a and shoe sample #5b7395 are recoloured at runtime. Keep these sample colours on parts that should remain customisable.
- Eyes, clothing, arms, legs and body poses remain parametric JavaScript because their paths depend on gaze, pose, joint angles, garment coverage and camera direction. Edit their renderer files rather than replacing them with rigid artwork.
- The existing studio-core.js, studio-ui.js and studio-scenes.js contain the original application logic; missions/character-bridge.js and missions/native-character-player.js continue to use the same shared rig interface.

The women's keski is an additional independently editable headwear option: `turbans/womensKeski.svg`. It uses the existing head registration, dynamic fabric palette, and automatic head projection. The original short keski remains available.

## Patiala Shahi and keski headwear references

`turbans/patialaDastaar.svg` is a complete replacement for the earlier pointed silhouette; its preset key is preserved. The new artwork illustrates two converging fans of folded cloth, a small matching underwrap, and a structured, slightly asymmetric crown. The three additional keski SVGs (`turbans/keskiGol.svg`, `turbans/keskiCross.svg`, `turbans/keskiRaised.svg`) are distinct, descriptive studio variants, not official named religious categories. Keep the existing local head coordinates and palette tokens when editing.

References consulted (2026-11-29):
- https://ascr.com.au/dastaar — keski reference photograph and explanation of individual variations.
- https://sikhsinindia.com/02-sikh-heritage/02-01-discover-sikhi/02-01-03-sikh-turbans.html — Patiala Shahi reference illustration.
- https://www.tribuneindia.com/news/amritsar/turbaned-glory-363169/amp — Patiala Shahi's clearly defined pleats on both sides and smaller dumalla variations.
- https://sikhnet.com/pages/tyingturbans — Sikh turban tying variations, including smaller dumalla styles.

### Sikh gallery portrait refinements

The `naturalChild`, `naturalYouth`, `naturalSoft`, `naturalStrong`, `naturalMature`, and `naturalToddler` profiles in `eyes/renderer.js` provide individual eye shapes, clipped brown irises, clean upper/lower lids, and expression/gaze support. Gallery assignments live in `sikhPortraitEyeStyles` in `studio-ui.js`; Harpreet retains `warmAlmond`. Mrs. Kaur uses the editable `hairstyles/sweptLowBun.svg`, phulkari kameez with shoulder dupatta and salwar. The original preset IDs and hairstyles remain available.

### Formal Punjabi achkan

`formalAchkan` in `clothing/renderer.js` adds an elegant deep-blue, knee-length formal coat with a standing collar, gold-coloured brocade detailing, buttoned front, embroidered hem/cuffs, and a coordinated cream churidar (`churidar`) and jutti. Choosing the top applies its matching bottoms and shoe colours as a starting point; headwear and all colours remain individually editable. The garment and sleeve details reuse the existing moving torso/elbow layers; trouser gathers follow the ankle rig. The original sherwani and other outfits remain unchanged. Reference: https://www.theknot.com/content/sikh-wedding and https://apnaorg.com/books/english/sikhs-legacy-of-the-punjab/sikhs-legacy-of-the-punjab.pdf (Sikh groom and bridal clothing). This is a formal fashion option, not a religious uniform.

### Woven Punjabi kameez

Harjit Kaur's preset uses a dedicated front and side kameez cut, woven hem, and an asymmetric chunni. The three-quarter view shares the front artwork's landmarks through the camera projection, and the native profile has a side slit and a shorter chest fold. The chunni runs from crown to hem in one piece, wraps both shoulders, and folds across the chest. The everyday, phulkari and elegant versions share the cloth cut and have editable fabric and border colours. Head and shoulder anchors share the pose. Below the shoulders, the loose cloth follows walking and turning with a delay, hangs forward during bows and responds to the wind slider. The kameez, chunni, salwar and juttis use the character's selected colours.

The Fabric control offers Auto drape, Light (chiffon), Medium (cotton), and Structured (brocade). Auto selects a response for each garment. The setting controls the step delay, swing and bend of flexible cloth. During floor poses the chunni follows the fitted crown and shoulders, releases below the shoulder line, and settles beside the body at floor level. The walking kameez is guided by the advancing knee, with trim and fabric following the same shape.

### Fitted Sikh beard and moustache combinations

Dada Ji uses the long flowing shape, Harpreet Singh uses the tapered shape, and Baldev uses the tied shape. Their front and three-quarter artwork comes from the editable SVGs in `beards/`, with matching profile contours in the beard renderer. The paired moustaches use the same upper-lip anchor in each view. Soft Coils and Long Ringlets add distinct textures and lengths, alongside updated Curly and Wavy shapes. The fitted silhouettes share a temple root beside the ear in profile. The beard silhouette stays fitted to the cheeks during speech, while the lip opening and moustache follow the viseme.

### Consolidated natural eye library

Only seven refined eye styles are exposed in Customize → Eyes. All premade character presets now use these styles. The previous 17 eye designs and their rendering paths were removed; their old keys exist solely in `legacyEyeReplacements` to load older saves or story rigs with the closest natural eye shape. Children and elders receive age-appropriate replacements. Current saved looks and scene actors are normalized when loaded, and random generation uses the reduced library. Existing character IDs, costumes and hairstyles are unchanged.

### Natural mouth library

Seven natural lip profiles share the local mouth anchor, complexion-aware lip colours, continuous upper and lower contours, and clipped teeth/tongue details. All 15 existing cue keys have individual geometry and are selectable in the speech timeline. The four older alternative keys `fine`, `wide`, `smirk`, `gap` map to compatible natural styles on load. The runtime renderer is the primary source; the 15 `mouths/*.svg` files are neutral reference poses regenerated from it. Cue timing and hard-cut lip-sync playback remain unchanged.

### Character and pose rendering

`renderCharacterRig` assembles the wardrobe, facial features, palette and camera projection into an SVG. The editor uses its live SVG, while animation cards and scene actors are assembled from the same clean template. Actor assembly leaves the live editor and other actors' poses intact. Scene actors namespace their SVG paint servers and clip paths after assembly.

`paintCharacterFrame` applies the resolved face and body pose to those layers. Preview cards, the editor, Timeline Studio and the native mission player use this path. The renderer only changes a face drawing when its expression, gaze or speech cue changes. Matha Tek uses a separate profile contact solver that handles the kneel, shoe roll, planted hands and forehead clearance around fitted headwear.

### Idle and overlapping action

The six-second standing idle has breathing, a small shift through the waist and shoulders, a slow gaze change, and two quick blinks. Feet and the ground shadow stay in place. The chest initiates the breath, then the shoulders and wrists move on offset curves. Long back hair and braids lag the head tilt, while the roots stay near the crown. Use the Idle card for any human character. Timeline actors use it between clips during playback, with a small offset per actor. Reduced-motion mode keeps the automatic idle still.

Walks and dances add a separate hair swing. Loose hair on reactions samples the previous head angle, so it settles just after the face. Selected standing gestures transfer a small amount of weight through the torso. Keep hands, feet, prop attachments and lip-sync authoritative. Use the same time-based sampling for playback and scrubbing.

Animation references: [Toon Boom’s animation principles](https://helpcentre.toonboom.com/hc/en-ca/articles/57087608774931-About-the-12-Principles-of-Animation) and [Animation Mentor on overlap and follow-through](https://www.animationmentor.com/blog/follow-through-and-overlapping-action-the-12-basic-principles-of-animation/).

### Subtle squash and stretch

Idle breathing, walking footfalls, and selected acting beats use bounded head and torso deformation. The torso compresses or stretches around the waist, and the head uses a smaller movement around the neck. A reciprocal width adjustment preserves projected area. The legs retain their gait and floor contacts. The chunni receives the same head and torso transforms at its anchors. Surprise and delight use an eased preparation, accent and settle, with chest deformation capped at 2.3%.

References: [The Illusion of Life principles in Animation Mentor’s animation guide](https://content.animationmentor.com/pdfs/AnimationMentor_TipsTricks_EveryAnimator.pdf#page=55) and [Animation Mentor’s squash and stretch lesson](https://www.animationmentor.com/blog/squash-and-stretch-the-12-basic-principles-of-animation/).

### Motion smoothness

`motion-engine.js` shares continuous Hermite stride curves, easing, immutable source path token caches and change-only SVG attributes. Walking preserves stance height and uses a slightly pre-bent, smooth knee solve to avoid snapping near full extension. Scene previews use the display frame clock and update face layers independently; speech repaints only when its cue changes. Preview walk entry is eased. Frame rate is a target, not guaranteed on all hardware.

### Speech coarticulation

The speech timeline and studio explanation/talking previews morph lip width, corner position, aperture, lip pressure and curvature during short cue-boundary intervals (at most 72 ms and no more than 34% of either neighboring cue). Teeth and tongue visibility are blended within the single clipped mouth cavity. Beard, moustache and beard socket use the same opening weight. Unchanged cues are cached. Audio clock, cue start/end timestamps, source SVGs and cue names remain unchanged. Other discrete expressions and existing mission-specific lip-sync renderers are not rewritten.
