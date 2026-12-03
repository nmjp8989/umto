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

Human characters use colour-adaptive skin, hair and fabric shading by default. The selected colour remains the midtone. Bodices, sleeves and standing trousers have self-contained SVG fabric gradients, including a defined shadow transition. Sleeve and leg gradients follow the existing animated surface rather than adding separate moving overlays. Body and arm outlines use a silhouette union without Gaussian blur, preserving the articulated geometry. Headwear retains its original colour and fold paths with stronger pleat contrast. Existing character IDs, saved appearances and motion contracts are unchanged. Further detailed artwork refinements can be made in the source assets independently.

## Cinematic Toon visual style

Choose Visual style beneath the camera controls in Character Studio or in the selected human character's Properties in Timeline Studio. Premium Toon remains the default for legacy characters and projects. Cinematic Toon changes the material lighting, using warm highlights, cooler deeper shadows, directional skin/hair gradients and a seven-stop fabric gradient with shadow-side reflected light. The setting is stored per character appearance or timeline actor; undo, save and reload preserve it. Both styles use the same vector paths, joints and speech animation. Animals and props retain their own artwork.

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

### Consolidated natural eye library

Only seven refined eye styles are exposed in Customize → Eyes. All premade character presets now use these styles. The previous 17 eye designs and their rendering paths were removed; their old keys exist solely in `legacyEyeReplacements` to load older saves or story rigs with the closest natural eye shape. Children and elders receive age-appropriate replacements. Current saved looks and scene actors are normalized when loaded, and random generation uses the reduced library. Existing character IDs, costumes and hairstyles are unchanged.

### Natural mouth library

Seven natural lip profiles share the local mouth anchor, complexion-aware lip colours, continuous upper and lower contours, and clipped teeth/tongue details. All 15 existing cue keys have individual geometry and are selectable in the speech timeline. The four older alternative keys `fine`, `wide`, `smirk`, `gap` map to compatible natural styles on load. The runtime renderer is the primary source; the 15 `mouths/*.svg` files are neutral reference poses regenerated from it. Cue timing and hard-cut lip-sync playback remain unchanged.

### Motion smoothness

`motion-engine.js` shares continuous Hermite stride curves, easing, immutable source path token caches and change-only SVG attributes. Walking preserves stance height and uses a slightly pre-bent, smooth knee solve to avoid snapping near full extension. Scene previews use the display frame clock and update face layers independently; speech repaints only when its cue changes. Preview walk entry is eased. Frame rate is a target, not guaranteed on all hardware.

### Speech coarticulation

The speech timeline and studio explanation/talking previews morph lip width, corner position, aperture, lip pressure and curvature during short cue-boundary intervals (at most 72 ms and no more than 34% of either neighboring cue). Teeth and tongue visibility are blended within the single clipped mouth cavity. Beard, moustache and beard socket use the same opening weight. Unchanged cues are cached. Audio clock, cue start/end timestamps, source SVGs and cue names remain unchanged. Other discrete expressions and existing mission-specific lip-sync renderers are not rewritten.
