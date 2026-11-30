# Umto animal, bird and other character artwork

This is the central SVG source library for Little Panth. The original art and rig IDs are preserved, including story-specific variants. Existing story players hydrate the referenced artwork into their stage before the animation code binds to its SVG groups.

## Directory

| Folder | Source artwork |
| --- | --- |
| ant | Missions 010 and 033 |
| cat | Missions 032 and 035 |
| chicken | Original hen/chicken and Mission 014 chick |
| crow | Mission 005 (also Mission 019) |
| dog | Shared character (017, 029) |
| dove | Mission 010 |
| elephant | Mission 025 |
| fox | Shared fox and variants 031, 032 |
| goat | Missions 015, 031 |
| goose | Mission 026 |
| grasshopper | Mission 033 |
| hare | Mission 007 |
| jackal | Mission 024 |
| lion | Mission 006 |
| monkey | Mission 022 |
| mouse | Shared character (006, 018, 035) |
| ox | Original standalone asset |
| sheep | Mission 013 sheep rig parts |
| sparrow | Mission 009 |
| stork | Mission 016 |
| tortoise | Mission 007 (also Mission 026) |
| wolf | Mission 013 |
| other | Sun, wind, oak and reeds |

## Editing

Edit the SVG here, not the corresponding stage file. Keep existing element IDs, data attributes, local coordinates and joint pivots intact unless the rig is updated together with the artwork. Story-specific movement and dynamic paths remain in each mission's stage.js (or the inline Mission 006 script). For the shared fox, see little panth/fox-character.js.

Some rigs generate body and limb paths in JavaScript, so their source SVG may be incomplete when opened on its own. Review the corresponding playable story for the assembled character. Some variants use story-specific CSS variables or scene paint definitions; those stay in the stage SVG and take precedence over copied preview definitions. Scene backgrounds, props, shadows and human characters remain outside this directory.

The loader imports SVG groups into the stage document rather than using image tags, allowing the existing animation to keep addressing every limb, eye, jaw and other rig ID. Do not change file paths without updating data-animal-src references. Use a local HTTP server (not file://) to preview the stories.

The migration preserves existing visual variants; it does not merge different rigs or redesign their artwork. Audio, dialogue, scene blocking and approval records are unchanged.

## Animals & Birds Studio

Open the main Umto Studio and select Animals & Birds, or use `?studio=animals`. The tab lists 37 character variants backed by 39 source SVGs (the sheep uses three). Search and category filters, zoom, mirrored original artwork, silent motion previews, current-pose SVG export and original source downloads are supported. The preview adapters preserve original story geometry but do not generate a new camera-angle drawing or audio; available motions are listed per rig. Scene-specific poses and original story animation code remain in their missions.

### Pig

`pig/character.svg` is the redrawn pig; `pig/rig.js` supplies its dedicated deterministic idle, walk, run and talking poses. Four continuous leg silhouettes use individual stance/swing cycles and level cloven hooves. The walk is a four-beat gait and the run preview is a faster diagonal trot. The head, eyelids, jaw, ears and curled tail are attached to the shared body movement. Preview movement is in place, not world-space travel. The `pig` root and existing catalog ID are unchanged.

### Horse

`horse/character.svg` is a redrawn chestnut horse with a continuous neck and barrel, layered mane/tail, expressive face and four long leg silhouettes with solid single hooves. `horse/rig.js` exposes deterministic `pose(mode,time)` and `apply(parts,root,mode,time)`. Walk uses a four-beat in-place gait; run uses a faster diagonal trot with brief suspension. Distinct foreleg carpus and hind stifle/hock geometry deform with the stride; stance hoof heights remain constant. The original root, catalog ID and source path remain unchanged. Mirrored profile artwork is supported; no separately drawn front view.

### Eagle

`eagle/character.svg` replaces the generic eagle with an original white-headed bald eagle, hooked golden beak, detailed talons and layered folded plumage. `eagle/rig.js` animates nine individual primary feather paths per wing, continuous shoulder/wrist deformation, secondary tail movement, tucked feet, head and beak motion. Fly and glide use the same articulated wings; the studio switches to an expanded motion envelope to avoid clipping at the top of a wingbeat. Idle and talk use folded wings. The original catalog ID and source path are unchanged. The artwork is a stylized side view, not a separate front-facing flight rig.

### Peacock

`peacock/character.svg` depicts an Indian peacock with a layered 39-feather train, individual concentric eyespots, a blue iridescent neck, facial markings and a fan-shaped crest. `peacock/rig.js` supplies dedicated idle/display/walk/talk poses. Idle and talk hold the train fanned; Display fan opens, shimmers and closes it in a loop. Walk folds the train and uses alternating stance/swing phases. Each feather remains attached to the same tail socket. Motion bounds include the full train. The stylized display view is not an independent front/side turnaround. The original source path and catalog ID remain unchanged.

### Duck and swan

`duck/character.svg` is a mallard with green head, white neck band, chestnut breast, blue speculum and webbed feet. `swan/character.svg` is a white mute swan with a curved neck, layered ivory feathers and orange/black bill. Both use their species-specific registrations in `waterfowl-rig.js`: alternating webbed-foot stance/swing, swimming (feet hidden under the implied waterline), flight with eight separately drawn primary feathers on each wing, and idle/talking facial movements. The studio uses motion-specific preview bounds. Swimming is an in-place pose without water scenery, not world-space locomotion. Both preserve their source paths and catalog IDs.

### Frog, snake and donkey

The frog has a dedicated crouch, launch, hop and landing cycle, continuous hind legs and forelimbs, webbed toes, bulging eyes and a talking mouth. Its library category is Amphibians. The snake uses one tapered body curve with a synchronized belly and scale pattern, a moving head, tongue flick and talking jaw; its Slither mode uses in-place undulation, with no artificial legs or blinking. The donkey has a compact grey equine body, long ears, short upright mane, pale muzzle, tufted tail, independently deforming fore/hind legs and single hooves. Walk and run are four-beat walk and diagonal trot previews. All three have dedicated rigs in their respective directories, with preserved root IDs and SVG paths. The artwork is a single view with mirroring, not a full turnaround.

### Bear and deer

The brown bear has a broad barrel, raised shoulder, rounded ears, broad integrated paws, shaded muzzle and small tail. The spotted deer has a slim barrel and long neck, cream belly and spots, large ears, branching antlers and small cloven hooves. Their source SVGs share `woodland-rig.js` for animation math while retaining species-specific proportions, limb geometry, gait speeds, facial movements and layer registration. Idle, walk (four-beat), run (faster diagonal trot), and talk use independent foot cycles with level stance heights. Motion envelopes retain the ears and antlers in the preview. The original IDs and paths remain unchanged; the preview is in-place profile art, not a full turnaround.

### Motion smoothness

Pig, horse, donkey, bear/deer, duck/swan and peacock use shared velocity-matched stance/swing curves and zero vertical lift velocity at touchdown. Their previews interpolate compatible SVG paths and transforms over a short mode transition; incompatible topology and visibility still switch discretely. The clock tolerates delayed frames without artificially slowing normal playback. These are in-place previews; travel-speed foot locking in world space is not implied.

### Refined woodland portraits and owl

Bear and chital stag artwork was rebuilt with shared trunk/limb colour coordinates, faded shoulder outlines, more organic contours, larger natural eyes and species-specific facial markings. Their existing velocity-matched locomotion stays intact, with softer blink transitions and redesigned jaws. The owl is a front-facing great horned owl with radial facial feathers, amber irises, ear tufts, barred breast/wing markings and detailed talons. Its own `owl/rig.js` supplies idle, fly, glide and talk, with ten articulated feather shapes on each wing. Explicit flight bounds include its full motion envelope. These are editable SVG profile/front illustrations, not a full 3D turnaround or independent new mission render.

### Owl preview correction

The owl now starts in Fly mode unless reduced motion is requested. Selecting a motion explicitly always starts playback, even with automatic playback disabled by the system preference. Source versioning prevents the previous SVG from being reused with a newer rig. Flight and folded surfaces are switched explicitly, the beak opens vertically, and the motion envelope is expanded for the deeper wingbeat. Preview errors show the actual exception rather than a generic message.

### Bat, honey bee and butterfly

The bat has deforming scalloped wing membranes, finger-bone contours, thumb claws, fur and large ears, with idle, fly, glide, hang and talk. The honey bee has three body sections, six legs, two pairs of translucent veined wings and stylized flutter rather than a high-frequency strobe. The monarch-inspired butterfly has mirrored orange and black forewings and hindwings, pale border spots and independent wing pivots, with idle, fly, rest wings and talk. All three preserve their canonical SVG paths and share `small-flyers-rig.js`, change-only SVG attributes and versioned source URLs. The motion previews are stylized and in-place. No story artwork or narration is modified.

### Sheep

The three Mission 013 sources now contain a redrawn layered cream fleece, a tapered leg with a split hoof, and a friendly face with a natural sheep eye and expressive ears. The studio assembles independent editable limb and face instances; idle, walk, run, graze and talk are available. Walk uses a four-beat gait, run a diagonal trot, and hoof orientation is corrected in the studio. Mission 013 retains its original flock placement, timing and activity labels with smoother head and leg motion. The studio uses in-place animation, not world-space foot locking.

### Shared dog

The studio lists one dog, `dog/character.svg`, with a refined portrait and coat, smooth stance/swing timing, sit, talk and tail wag. Missions 017 and 029 use the same artwork, preserving Sheru and Moti root IDs, collar colours and story prop attachment points.

### Shared mouse

One `mouse/character.svg` supplies the studio and Missions 006, 018 and 035. Older duplicates are removed. Story roles retain their names and individual colour palettes through the loader. Mission 018 uses the canonical mouse with its existing food-contact cues, and Mission 035 retains bell-contact and role-specific rig IDs. The preview uses a stable four-leg in-place stance/swing cycle, separate tail and head motion, and blinking/talking.

### Dog portrait and anatomy

The canonical dog has a continuous shoulder/neck profile, overlapping unoutlined neck joint concealed by the collar, softer limb sockets, shaped paws, floppy ears and an expressive eye and muzzle. Studio walk/run deforms four continuous leg silhouettes and keeps stance soles level. Missions 017 and 029 retain the original group IDs and mouth/roti attachment coordinates; their story-specific rotation rigs remain intact.

### Elephant refinement

Mission 025's shared Asian elephant now has a more natural barrel and shoulder, layered ears, a small tusk, refined eye, continuous head and trunk, broad feet and moving skin folds. The studio includes a raise-trunk loop and relaxed trunk pose. The story retains its original trunk endpoint, gripping coordinates and travel gait.

### Dog mouth rig

The shared dog uses a fixed upper muzzle with a matched deforming lower jaw and mouth cavity, a restrained canine tooth, and a tongue that appears as the jaw opens. The studio has Talk, Bark and Pant previews. Mission 017 and 029 call the same mouth geometry without changing mouth prop anchors or story cues.

### Elephant full rebuild

Replaced the previous elephant with a round-bodied, child-friendly Asian elephant, deeper forehead, larger ear, softly shaded cheeks, thicker pillar legs without closed hip seams, a longer relaxed trunk, and a small tusk. The trunk remains one continuous head silhouette, with 33 smoothly sampled stations and preserved animated contact coordinates. The studio and Mission 025 use the same updated outline logic. The explicit story grip points are unchanged; the neutral trunk resting position is lower.

### Indian rhesus macaque

The shared monkey is now a stylized Indian rhesus macaque: earthy golden-brown fur, smaller ears, pinkish bare face, defined muzzle, narrow shoulders, longer tapered limbs and a naturally arcing non-grasping tail. The shared rig draws continuous limb contours in the studio and Mission 022. Existing cap crown, hand targets, root IDs and character colour overrides are retained. The standing and walking previews remain stylized upright poses to match the cap-seller story.

### Hen redesign

The shared hen now has a rounded feathered breast, compact hen tail, layered wing, continuous neck/head, smaller red comb, wattle, expressive eyes and articulated beak. Two matching strokes are animated together for each leg; the left-facing studio walk/run advances the lifted foot in the correct direction. Peck and Cluck modes are available. Mission 020 retains its beak tip at (-46,-16), story-specific red palette and grain interactions; other source-image consumers retain the original viewBox and root placement.

### Storybook monkey

The Indian macaque is restyled to match the other Umto animals: rounded silhouette, warm golden-brown fur, soft dimensional highlights, friendly eyes, rounded ears, cream chest and natural muzzle. The same vector anatomy supports upright gestures and sitting, plus four-legged walk/run in the studio. Mission 022 retains its upright performance, crown coordinates and exact hand targets. Shading overlays keep existing per-monkey fur palette overrides working.

### Monkey shoulder connections

Arm roots are now embedded in the torso, including the transformed shoulder during quadrupedal locomotion. A smoothly tapered, two-cubic-curve arm silhouette replaces the previous angular contours. Near shoulder shading fades into the torso using a unique per-instance mask, and the shoulder outline begins below the joint. Hand centers, crown anchors, story targets and leg animation are unchanged.

### Continuous macaque illustration

Inspired by the peacock's careful contours and coordinated gradients, the macaque uses one opaque compound surface for the torso and near limbs. Its outline is drawn underneath that surface; the shoulder mask has been removed. The far limbs use darker fur for depth, and the near limbs use the identical user-space coat gradient. The four-legged gait has a dedicated horizontal torso, while upright gestures retain their story anchors. The face, tapered tail and coat details were redrawn. The three cap-seller monkeys retain distinct gradient palettes, crown and palm coordinates.

### Lion

Mission 006's male lion has a layered 33-lock mane, warm golden coat, three-quarter feline face, amber eyes, whisker pads, rounded paws and a tufted tail. Torso and near limbs share a user-space gradient; outlines behind opaque surfaces remove internal seams. The dedicated rig supplies idle, four-beat walk, faster diagonal trot, sleep, talk and roar. The original lion, face, tail, paw IDs and placement are retained. The story's approaching lion now walks, and its lifted paw deforms from the shoulder. The existing mouse support track remains in its original resting-paw region.

### Lion resting pose

Sleep now uses a dedicated recumbent pose: chest and belly lowered toward the ground, folded hind legs, forward resting forepaws, a lowered tilted head, closed eyes and a settled tail. Subtle breathing moves the torso rather than floating the whole character. The resting near paw remains within the original Mission 006 mouse support region. Morning and Scamper use the same resting pose, and leaving Sleep restores the standing torso and regular leg geometry.

### Grey wolf

Mission 013's wolf is redrawn with a charcoal saddle, layered grey coat and cream neck ruff, upright pointed ears, long tapered muzzle, amber eye and bushy dark-tipped tail. The torso and near legs use the same coordinate-space coat gradient and a behind-fill outline to remove internal seams. A dedicated rig supplies four-beat walk, faster diagonal trot, talking, blinking and a silent raised-head howl. The story retains its original root ID, placement, facing and timing; the moving wolf now uses the shared deforming limbs instead of rigid rotations. All artwork remains editable SVG.

### Dedicated monkey front view

The default monkey artwork is now a separately drawn, symmetric front-facing macaque with balanced almond eyes, centered nose and muzzle, round ears, a warmer layered coat, narrower forearms and distinct knees and feet. Both arms and legs share the same opaque user-space coat surface; outer strokes are painted behind the fills, without alpha-faded shoulder joints. Idle, Sit, Wave and Talk use the front rig, while Walk/Run use the existing profile gait. Mission 022 continues to clone only the original profile, preserving cap crown/paw contacts and story palettes. A static front draft was rendered and inspected locally; runtime and deployment checks are separate.

### Goat rebuild

Both goat SVG sources (Missions 015 and 031) are rebuilt from the same domestic-goat illustration: long rib cage, smooth articulated limbs, ringed swept-back horns, pendulous ears, beard, horizontal pupils, tapered muzzle, cloven hooves and layered warm coat. A continuous compound body/near-leg surface and behind-fill outline replace the older silhouette; the moving neck follows the original head pivot at (26,-74). The shared goat rig provides idle, walk, run, graze and talk with velocity-matched studio gait, and the bridge/well stories retain their original foot targets, terrain, brace, drink, coat palettes and collar/bell cues. The source SVGs now include complete neutral geometry without requiring runtime animation.

### Indian hare

Mission 007's hare has a slender tawny body, agouti saddle, powerful haunches, long black-tipped ears, elongated hind feet, tapered face, warm brown eye, whiskers and a dark-topped short tail. The near limbs and torso use one coordinate-space coat gradient and an outline beneath their opaque surfaces. The dedicated shared rig offers idle, four-beat walk, paired bounding run, sleep and talk. During the bounding preview the fore/hind pairs alternate stance and suspension, with grounded feet and independent ear follow-through. Sleep folds the limbs, lowers the torso and head and relaxes the ears, instead of vertically squashing the animal. Mission 007 uses these poses at the original story locations and timing, retaining the race and dialogue cues. No narration is modified.

### Indian golden jackal

Mission 024's jackal is fully redrawn with a slender body, golden-grey grizzled saddle, pale neck ruff, tall triangular ears, narrow tapered muzzle, amber eye, dark-tipped tail and articulated tapered legs. Opaque torso and near-leg surfaces share the same coat gradient and are painted over their outlines, removing shoulder seams. The shared rig offers idle, walk, run, howl and talk. The story uses its original signed travel distance, expressions and exact near-paw drum target; the `near-paw` marker remains at the original contact center, and the limb deforms toward that point. Existing narrative, camera, and sound cues are unchanged.

### Dromedary camel

New reusable library character (not yet assigned to a mission). The single-humped camel features a sculpted golden-sand hump, continuous long curved neck, detailed fur, small rounded ears, long eyelashes, split upper lip, tufted tail and padded two-toed feet. The near legs share the torso's coordinate-space coat and behind-fill outlines. The dedicated rig supports idle, lateral walking gait, fast pace, kneeling and talking. Kneel lowers the torso toward the ground while the fore and hind legs fold through articulated contours; it does not squash the character. The neutral SVG contains all artwork and can be opened without the rig. The studio now omits the original-story link for library-only characters.

### Indian leopard

New reusable leopard character for Aesop and other stories, with golden coat, irregular individually drawn broken rosettes, creamy underside, muscular feline shoulders, long tapering ringed tail, rounded ears, green-gold eye and soft whisker pads. Markings are not a static repeating texture: the torso carries distinct rosettes, and clipped leg and tail markings follow their articulated geometry. A behind-fill outline and common coat gradient unify the foreground shoulders and legs. Dedicated rig offers idle, four-beat walk, galloping run, low stalking walk, ground-resting sleep, roar and talk. Sleep folds the limbs, lowers the chest, relaxes the head and places the tail near the ground. The source SVG is complete at its neutral pose; no existing story is altered.

### Weasel

New reusable long-bodied weasel for The Bat and the Weasels and other fables. The chestnut coat, pale throat and belly, small round ears, tapered face, dark eyes, short narrow tail and compact paws distinguish it from the larger canids. The body contour and its fur highlights bend with the running spine, while the near limbs share one coat and behind-fill outline. The rig supports idle, walk, paired bounding run, curled ground rest and talk. During sleep the torso and head lower, the paws fold and the tail curls beside the body. The SVG has complete neutral artwork and no story dependency.

### Hedgehog

New reusable hedgehog for The Fox and the Hedgehog and other fables. The soft cream face has a pointed muzzle, rounded ears, brown eyes, nose twitch and fine whiskers. 75 individually varied, short curved quills have pale shaft bands, darker tips and layered shading, forming a soft irregular silhouette rather than long porcupine spines. A dedicated rig supplies idle, walk, run, protective curl, sleep and talk. Curl gradually tucks the limbs, head and tail underneath the coat and reshapes the coat toward a ball; it holds the curled pose. Sleep lowers the head and folds the paws without fully curling. Neutral artwork is self-contained, with no existing mission changes.

### Indian crested porcupine

New reusable Indian crested porcupine for The Porcupine and the Snakes and other fables. Unlike the hedgehog, this stocky animal has a grey-brown coat, robust paws, a rounded face, a short rattling tail, 69 independently hinged long, tapered banded quills, and a separate 22-strand crest. Its quill shafts carry alternating pale and dark sections and an individual pivot. The rig supplies idle, walk, run, raise quills, sleep and talk. Defense raises the crest and fans the quills without projecting them; sleep lowers the torso and folds the paws. The neutral SVG is standalone and does not modify any existing mission.

### Hedgehog visibility and attachment correction

The short tail now begins well inside a fuller rump contour, moves and compresses with the underbelly, and disappears only during the protective tuck. The cream head is moved 28 units forward and the quill coat is slightly narrower and further back, revealing the eyes, forehead, ears and muzzle while retaining a continuous neck overlap. The curl still tucks the head beneath the coat. Neutral and animated view bounds are widened to contain the more visible head.

### Mole

New reusable mole for The Mole and His Mother and other fables. Its compact velvety charcoal-grey body, pointed pink snout, tiny eyes, lack of projecting external ears, broad outward-facing forepaws with five distinct ivory claws, smaller hind paws and short attached tail are drawn as editable SVG shapes. The near limbs and torso share one coat surface with behind-fill outlines. The shared mole rig supports idle, walk, run, dig, ground sleep and talk. Dig alternates forepaw lifts, reaches and backward scraping strokes, with independent nose movement and head nod. The asset has no terrain or dirt embedded, so it can be placed in any scene. No existing mission is modified.

### Rooster

New reusable domestic rooster for The Cock and the Jewel and related fables. Its prominent red comb and double wattles, pale earlobe, golden-copper neck hackles, green-black curved sickle tail, layered copper wing coverts, amber eye, separately animated beak and spurred feet distinguish it from the hen. Seven curved tail feathers and individual wing and neck feather shapes remain editable. Dedicated rig provides idle, walk, run, peck, crow, flap wings and talk. The neck pivot overlaps the breast and lowers the beak toward the ground for pecking; crow raises the head and opens the beak, with secondary tail, comb and wattle movement. The neutral SVG is self-contained; no existing mission is modified.

### Indian sarus crane

New reusable sarus crane for The Wolf and the Crane and other fables. This species is distinct from the stork: silver-grey layered wing plumage, bare red head and upper neck, pale crown, long pale bill and tall pink legs. Both wings have separate primary, secondary and covert feathers. A sampled, tapered neck contour is shared by the red upper neck and grey lower neck to keep the connection continuous through foraging and flight. Dedicated rig supports idle, long-stride walk, forage, fly, glide, call and talk, with a forward-extended neck and trailing legs in flight. The source SVG is complete in its neutral pose; no existing mission is changed.

### Grey heron

Reusable grey heron for The Heron and other fables. Its blue-grey body, layered wing feathers, pale S-shaped neck, dark crown stripe and swept-back crest, pointed golden bill, amber eye and articulated wading legs distinguish it from crane and stork. The continuous sampled neck surface blends three independent centerlines: a sigmoid standing neck, a forward/downward fishing strike, and the folded neck used during flight. The neck's dark streaks and highlights follow the deformation. Modes: idle, walk, fish, fly, glide and talk. Flight unfolds separately feathered wings while the legs trail. Fishing is a reach-and-strike gesture without embedded fish or terrain. Neutral artwork is standalone; no existing story is modified.

### Barn swallow

New reusable barn swallow for The Swallow and the Crow and related fables. The compact streamlined bird has glossy blue-black upperparts, a rust-red forehead and throat, dark breast band, cream belly, small bill, expressive dark eye, pointed wings and deeply forked tail with long streamers. Individually articulated primary feathers and coverts follow continuously recalculated wing geometry; the distal wing bends with its stroke. The forked tail spreads and adjusts with flight. Dedicated rig supplies idle, perch, hop, fly, glide, call and talk, with feet tucked in flight. The neutral SVG is standalone; no existing mission is modified.

### Common nightingale

New reusable common nightingale for The Hawk and the Nightingale and related fables. Rounded warm-brown body, pale buff breast and throat, soft eye ring, expressive dark eye, slim bill and a distinct straight russet feathered tail distinguish it from the swallow. Individual primary and covert shapes follow a flexible wing surface during flight. The rig supports idle, perch, hop, fly, glide, sing, call and talk. Singing coordinates raised head, throat and breast motion with phrased beak movements; it is a silent animation, with story audio supplied separately. The SVG is self-contained in its standing pose and no existing mission is modified.

### Shikra hawk

New reusable hawk based on the Indian shikra for The Hawk and the Nightingale and other fables. Distinct from the white-headed eagle: slate-grey head and upperparts, warm rust bars across the cream breast, orange eye, yellow cere, hooked grey bill, long barred tail and independently drawn rounded wing feathers. Each articulated wing follows continuously generated shoulder-to-tip contours with separate feather bars and shafts. Talons have separate toes and curved claws. The rig supports idle, perch, walk, fly, glide, swoop, call and talk; the swoop tilts the body, partially sweeps the wings and extends the feet. Neutral SVG is standalone and no existing mission is changed.

### Crab

New reusable coastal crab for The Young Crab and His Mother and related fables. A warm orange-red sculpted carapace, short expressive stalk eyes, eight separately articulated walking legs, and two independently hinged chelipeds distinguish the character. The sideways gait alternates leg groups and preserves a staggered ground plane. The claw arms deform from shoulder to wrist while each movable pincer opens independently. Modes: idle, walk, run, pinch, wave and talk. The studio includes a new Crustaceans category. Neutral SVG is self-contained and no existing mission is changed.

### Golden freshwater fish

Reusable carp-inspired freshwater fish for The Fisherman and the Little Fish and other fables. The golden coat carries 75 individually drawn scales attached to a continuously bending body contour. The tail and fins deform and articulate separately, with matching rays and highlights. The gill and mouth animate independently. A distinct frontal drawing blends into the foreshortened profile at the midpoint of the turn. Modes: idle, swim, dart, turn and talk. The Fish category is added to the studio; the neutral SVG contains all art and no existing mission is changed.

### Bottlenose dolphin

Reusable marine mammal for The Monkey and the Dolphin and related fables. The streamlined blue-grey coat, pale underside, rounded forehead, bottlenose beak, blowhole, dorsal fin, two pectoral flippers and horizontal paired flukes are distinct from the freshwater fish. Its body and tail share a continuously evaluated vertical bend; the dorsal fin follows that contour and the pectoral flippers articulate separately. The rig provides idle, swim, dart, glide, leap, dive and talk. Leap and dive animate the entire body pitch and vertical movement without embedding water or terrain. The dolphin is categorized as a mammal, not a fish. Neutral artwork is self-contained; no existing mission is modified.

### Scarab beetle

Reusable scarab-inspired metallic green beetle for The Eagle and the Beetle and related fables. Paired ridged elytra, segmented abdomen, pronotum, expressive head, fan-shaped antenna clubs and six independently articulated legs form a three-quarter dorsal illustration. Both hard wing covers hinge open to reveal separate veined membranous wings. The walking and running rig uses alternating tripod steps; flight tucks the legs and flexes the wings. Modes: idle, walk, run, open wings, fly and talk. The neutral SVG is self-contained; no existing mission is changed.

### Housefly

Reusable housefly for The Flies and the Honey and other fables. The three-quarter design has a segmented abdomen, four dark longitudinal thoracic stripes, two reddish compound eyes with individually drawn facets on the near eye, short bristles, antennae, a sponging mouthpart, six articulated legs, one pair of translucent veined wings and small halteres. The dedicated rig alternates tripod walking steps, tucks the legs in flight, flexes the wings, moves the antennae, and raises the front legs for a grooming gesture. Modes: idle, walk, run, groom, feed, fly, hover and talk. Neutral SVG is self-contained; no existing story is modified.

### Rabbit

Reusable compact cottontail-style rabbit distinct from the lean, long-eared Indian hare. The round body and cheeks, soft warm-brown coat, pale belly, fluffy white tail, shorter broad ears, expressive eye, twitching nose and rounded paws form a separate character. Foreground limb outlines are under the continuous body and near limb fills, using a common coat gradient. The paired hopping cycle has a crouch, hind-leg push-off, suspension, forepaw landing and hindpaw recovery; the legs compensate for body movement. The rig provides idle, walk, hop, run, sit, sleep, nibble, dig and talk. Neutral SVG is standalone and the existing hare and missions are unchanged.

### Bay mule

Reusable bay-coated mule for Aesop's mule fables. Its broad horse-like barrel, long upright ears, short dark mane, pale muzzle, dark lower legs and single strong hooves distinguish it from the horse and donkey. A shared coat gradient, continuously evaluated neck and foreground leg contours maintain a connected silhouette. The legs compensate for body bob to preserve hoof contact. Modes: idle, walk, trot, run, graze, bray and talk. A four-beat walking cycle, diagonal paired trot and faster running gait are distinct; grazing bends the neck and muzzle downward, and braying moves the head, ears and mouth. Neutral SVG is self-contained; no existing mission or character is changed.

### Brown rat

Reusable brown-rat character, distinct from the shared mouse: sturdier barrel, longer wedge-shaped muzzle, smaller ears, warm grey-brown coat, pale underside, pink paws and a long tapering ringed tail. The tail is a continuous animated surface with matching highlights and rings; the body and leg shoulders deform together, with a shared coat gradient and ground-compensated paw placement. Modes: idle, walk, run, sniff, sit, nibble, groom, sleep and talk. Sitting and feeding raise the shoulders and front paws; sniffing animates the nose and whiskers. The existing mouse, hare and missions remain unchanged.

### Indian wild boar

Reusable wild boar for Aesop's wild-boar fables. A high muscular shoulder, sloping rump, grey-brown coat, 28 separately drawn crest bristles, layered fur detail, pointed ears, long snout, paired curved tusks, and short tufted tail distinguish it from the domestic pig. A common coat gradient and continuous neck and near-limb contours preserve the silhouette. The gait rig independently controls four cloven hooves, body weight and ear and tail motion. Modes: idle, walk, run, charge, root, grunt, sleep and talk. Rooting lowers the snout, charging sets a forward head position, and sleeping lowers the body with folded legs. The existing pig and missions remain unchanged.

### Eurasian lynx

Reusable lynx with a compact tawny spotted coat, long legs, broad furry paws, short black-tipped tail, pronounced cheek ruffs, dark ear tufts and expressive green-gold eyes. Solid spots distinguish it from the leopard's rosettes. Continuous coat contours join the four articulated limbs; the spot placement follows the moving body and limbs. Modes: idle, walk, run, stalk, pounce, sit, sleep, call and talk. A dedicated pounce cycle includes a preparatory crouch, hind-leg push-off, aerial reach and forepaw-first landing. The character is independent of existing feline rigs and does not modify any mission.

### Common raven

Reusable common raven, distinct from the existing crow: heavier curved bill, blue-black sheen, shaggy throat hackles, broad individually drawn wing feathers and a graduated nine-feather wedge tail. The two flight wings deform separately; the tail fans and the feet articulate for perching, walking and flight. Modes: idle, perch, walk, hop, fly, glide, peck, call and talk. The beak opens independently with coordinated throat movement. Neutral SVG is self-contained, and the existing crow and missions remain unchanged.

### Western jackdaw

Reusable jackdaw for the jackdaw fables, distinct from both crow and raven. Its compact body, silver-grey nape, dark cap and face, pale ivory-blue iris, short bill, compact graduated tail and layered blue-grey feathers form a separate character. The wings deform independently, the tail fans, and the four toes and claws on each foot articulate during perching, walking, hopping and flight. Modes: idle, perch, walk, hop, fly, glide, peck, call and talk. Neutral SVG is self-contained; no existing character or mission is changed.

### Eurasian jay

Reusable Eurasian jay with pinkish-brown plumage, a pale streaked crown and animated crest, pale blue iris, dark moustachial marking, white rump, dark graduated tail, and individually drawn blue-and-black barred wing coverts. Folded and flight wings have separate artwork; flight feather and barring geometry moves together as the wing bends. Both feet and the nine tail feathers articulate independently. Modes: idle, perch, walk, hop, fly, glide, forage, call and talk. A foraging pose lowers the beak toward the ground. The self-contained SVG and dedicated rig do not change existing missions or other birds.

### Black kite

Reusable black kite (Milvus migrans) with warm brown feather layers, pale streaked head, amber iris, yellow cere, hooked bill, broad fingered wings, pale wing windows and ten graduated tail feathers arranged in a shallow fork. Both wings deform independently, tail fan and steering follow flight mode, and the talons reach in the swoop pose. Modes: idle, perch, walk, fly, glide, soar, bank, swoop, call and talk. Soaring uses subtle wing adjustments and a slow tail steering cycle; banking changes body pitch and wing angles. Existing hawk, eagle and missions are unchanged.

### Eurasian skylark

Reusable skylark for the lark fables, including The Lark and Her Young Ones. Warm buff-brown streaked plumage, pale eyebrow and belly, short animated crown crest, fine pointed bill, white outer tail feathers and elongated hind claws distinguish it from other small songbirds. Flight feathers and feet articulate separately. The dedicated song-flight mode depicts takeoff, climbing while singing, a high song phrase, controlled descent with partially folded wings, and landing. Singing moves the beak, throat and crest; it is visual only and can be driven by story audio via the opening option. Modes: idle, perch, walk, hop, fly, glide, forage, sing, song flight, call and talk. No existing mission or bird is changed.

### Ring-necked pheasant

Reusable male common pheasant with copper-gold scalloped plumage, layered barred wing feathers, iridescent green-blue head and neck, white collar, red facial patch, expressive amber eye and long tapering barred tail. The neck and head articulate separately, the ten tail feathers fan and steer, and the feet include separately animated toes, claws and spurs. Modes: idle, walk, run, strut, peck, fly, glide, burst flight and talk/call. A dedicated short flight cycle models a rapid takeoff, climb, controlled descent and landing. Neutral SVG is self-contained; existing birds and missions remain unchanged.

### Partridge (grey francolin)

Reusable Indian grey francolin-inspired partridge (teetar), with a rounded buff-brown body, finely barred plumage, russet facial patch, pale throat and dark throat necklace, chestnut short tail, detailed toes and pink-grey legs. The wing feather bars move with their respective shapes during flight, and the neck articulates for ground pecking, calling and resting. Modes: idle, walk, run, peck, forage, sleep, fly, glide, burst flight, call and talk. The dedicated flush cycle depicts rapid takeoff, short climb, descent and landing. Neutral SVG is self-contained; the existing pheasant and other birds are unchanged.

### Paper wasp

Reusable paper wasp for the wasp fables. The slender yellow-and-dark banded abdomen attaches through a narrow petiole, distinct from the existing bee. Six long articulated legs follow a tripod walking gait, and two pairs of translucent, veined wings have separate geometry and coordinated movement. Long curved antennae, shaded compound eyes with facet detail and articulated mandibles provide expressive close-ups. Modes: idle, walk, run, fly, hover, groom, feed, sting pose and talk. The abdomen pivots at the waist in the defensive pose; no target or injury is depicted. The neutral SVG is self-contained; existing insects and stories remain unchanged.

### Hornet

Reusable Asian hornet-inspired character with a prominent orange head, robust dark thorax, broader orange-and-dark banded abdomen, short overlapping waist, strong mandibles and translucent amber-tinted wings. It is visually distinct from the slender paper wasp and bee. The six leg assemblies use alternating tripod steps, while the two pairs of wings, antennae, abdomen and mandibles articulate separately. Modes: idle, walk, run, fly, hover, groom, feed, sting pose and talk. The sting pose flexes the abdomen without depicting injury. Neutral SVG is self-contained; no existing insect or mission is changed.

### Mosquito (Aedes-inspired)

Reusable mosquito with a slender dark-grey body, pale abdominal rings and lyre-like thorax markings, six long white-banded articulated legs, a single pair of narrow translucent wings, two halteres, curved bristled antennae, compound-eye details and a gently flexible proboscis. Tarsal markings follow the curved leg surfaces during the tripod gait and trailing-flight pose. Modes: idle, walk, fly, hover, land, groom, feed and talk. The landing cycle extends the legs before touchdown and folds the wings afterward. Feeding is a visual pose without a host or injury. Wingbeat frequency is intentionally stylized for on-screen readability. Neutral SVG is self-contained; existing insects and missions are unchanged.

### Gnat (non-biting midge-inspired)

Reusable gnat for Aesop's gnat fables. A small slender olive-grey segmented abdomen, rounded thorax, feathery antennae, six fine articulated legs, a single pair of translucent narrow veined wings and two halteres distinguish the gnat from the mosquito and housefly. Short mouthparts replace the mosquito's long proboscis. Modes: idle, walk, fly, hover, dart, land, groom and talk. Individual darting flight uses an irregular smooth weaving path; the landing cycle extends the legs before touchdown. The stylized wingbeats are display-friendly rather than physically exact. Neutral SVG is self-contained; existing insects and missions remain unchanged.

### Flea

Reusable wingless flea, inspired by the laterally compressed form of a cat flea. Reddish-brown overlapping abdominal plates, fine backward-facing bristles and comb-like head and thorax markings distinguish it from the other insects. Six articulated legs include prominent tapered hind femora and spined tibiae. A dedicated jump cycle includes a grounded preparatory crouch, extension at takeoff, a curved airborne trajectory, tucked limbs and a cushioned landing. Modes: idle, walk, run, jump, groom, feed and talk. The expressive eye and feeding animation are stylized for stories; no host or injury is depicted. Neutral SVG is self-contained. Existing insects and missions remain unchanged.

### Moth (tasar silk moth-inspired)

Reusable Indian tasar silk moth-inspired character with warm copper-amber wings, four ringed translucent-looking eyespots, detailed veins and wing-scale flecks, soft furry thorax and segmented abdomen, two plumose antennae and six articulated legs. The four wings have independent projected wingbeat surfaces, with their patterns attached to the artwork. Rest mode folds the wings into a tent-like posture; landing transitions from flight to that resting pose. Modes: idle, walk, fly, hover, land, rest, groom and talk. Eye and mouth expressions and wingbeat frequency are stylized for storytelling. Neutral SVG is self-contained, and the existing butterfly and other insects are unchanged.

### Toad (Asian common toad-inspired)

Reusable stout terrestrial toad, distinct from the existing green pond frog. Ochre-brown coat with individually shaded raised warts, cream underside, prominent parotoid gland, golden horizontal-pupil eyes, broad mouth and short rounded legs with articulated toes. The dedicated rig deforms thigh and shin contours through walking, crouching, short-hop extension, airborne tuck and cushioned landing. Croaking visually expands the vocal throat with coordinated jaw movement; sleeping lowers the body and closes the near eye. Modes: idle, walk, hop, croak, sleep and talk. Croaking is a visual animation, ready for story audio. The neutral SVG is self-contained; existing frogs and missions are unchanged.

### Whale (humpback-inspired)

Reusable baleen whale character with a broad blue-grey body, small dorsal hump, rounded head tubercles, paired blowholes, pale ventral throat pleats, long scalloped pectoral flippers and broad horizontal tail flukes. A shared deformation function bends the rear body, dorsal fin, belly, clip and paired flukes together; the forebody remains stable for face animation. Pectoral fins articulate separately. Modes: idle, swim, glide, dive, breach, spout and talk. The breach cycle models an ascending pitch, curved airborne trajectory and recovery dive; the spout is a stylized mist and droplet effect. Background water and splash effects belong to story scenes, and the mouth is stylized rather than a detailed baleen feeding rig. Neutral SVG is self-contained. Existing dolphin, other animals and missions are unchanged.

### Oyster

Reusable stationary oyster with an asymmetrical layered gray-tan shell, individually drawn growth ridges, pearlescent interiors, an organic fleshy mantle and a stylized expressive storybook face. The upper valve has separately illustrated exterior and interior surfaces on a common projected hinge; it transitions through an edge-on profile without separating from the lower shell. Modes: idle, open shell, close shell, snap shut, feed, sleep and talk. Feeding includes subtle mantle motion and illustrative water bubbles; the face and bubbles are storybook conventions rather than literal oyster anatomy or filtration. There is no pearl prop by default. Adds the Molluscs studio filter for future shelled animals. Neutral SVG is self-contained. Existing animals and missions remain unchanged.

### Garden snail

Reusable garden snail with an amber-brown shell, continuous logarithmic-style spiral band, growth ribs, highlights, shaded shell aperture, textured olive-green soft body and a continuous muscular foot. Two flexible upper eye-bearing tentacles and two lower sensory tentacles articulate separately. The foot generates traveling wave marks while the body stretches and contracts in the crawl preview; story movement can be provided by the scene. Retraction telescopes the eye stalks and contracts the soft body into the shell opening, with a separate emergence and looping hide mode. Modes: idle, crawl, feed, retract into shell, emerge, hide and emerge, sleep and talk. Eyes and mouth are stylized for storybook expression. Neutral SVG is self-contained; no existing animal or mission is changed. Completes the planned 39 main additions to the original 38-animal library.

### Lioness

Separate adult Asiatic lioness-inspired character with a smooth mane-free silhouette, tawny shaded coat, pale underside and muzzle, round ears, amber eye, broad paws and a continuously deforming tail with a dark tuft. Near-limb outlines are behind the overlapping coat surfaces, with shared coat shading at the shoulder and hip. Modes: idle, walk, run, stalk, pounce, sit, sleep, roar and talk. Sleep lowers the torso toward ground level, folds the legs, reaches the front paws forward, lowers the head, closes the eye and settles the tail. Roaring is visual only; story audio can drive the mouth separately. Neutral SVG is self-contained. Existing lion and missions are unchanged. First optional variant toward the 90-animal library target.

### Lion cub

Separate juvenile lion with compact body, oversized rounded ears, broad head, large expressive amber eyes, pale muzzle, soft tawny coat, faded juvenile spots, short legs with broad paws and a flexible smaller tufted tail. Body, spots and limb attachment points deform together; the near-limb outlines lie behind shared coat surfaces. Modes: idle, walk, run, play bow, pounce, sit, sleep, roar and talk. The play bow lowers the chest while the hindquarters remain higher; pouncing uses a preparatory crouch and airborne reach. Sleep folds the limbs and brings the head down toward the extended forepaws. The cub's roar is visual only and accepts independent mouth opening for story audio. Existing adult lion, lioness and missions are unchanged. Second optional variant toward the 90-animal target.

### Baby goat

Independent domestic goat kid with a compact cream coat and caramel patches, floppy ears, small horn buds, broad juvenile face, horizontal pupils, short raised tail and small cloven hooves. Continuous tapered limbs connect to the body; the neck contour follows the separately articulated head when grazing. Modes: idle, walk, trot, run, jump, graze, sleep, bleat and talk. The jump cycle includes preparatory crouch, airborne tuck and recovery, with floppy ears and tail following the movement. Sleep lowers the torso and folds the legs. Bleating is visual only and can receive independent speech opening from story audio. Existing adult goats and missions remain unchanged.

### Wild goat (markhor-inspired)

Separate adult male mountain goat with tapering spiral horns, horn growth ridges, rugged grey-brown coat, shaggy cream chest, flowing beard, dark lower legs, expressive horizontal pupils and cloven hooves. A deforming neck follows the head and shared coat surfaces conceal the shoulder and hip outlines. The lower-leg shading follows the articulated limbs. Modes: idle, walk, trot, run, climb uphill, leap, graze, sleep, bleat and talk. The climbing preview uses a tilted body and a high-stepping gait; actual rock contact and elevation changes belong to the story scene. The horns use a stylized continuous corkscrew projection rather than a photorealistic 3D model. Sleep lowers the torso and folds the legs. Bleating is visual only. Existing domestic goat, baby goat and missions remain unchanged.

### Lamb

Independent juvenile sheep with a scalloped ivory fleece silhouette, 45 layered body wool locks, a curly forehead and chest, hornless rounded face, soft drooping pink-lined ears, expressive horizontal pupils, a short woolly tail and small cloven hooves. Fleece stretches with the torso, while the continuous leg and neck geometry articulate underneath. Modes: idle, walk, trot, run, jump, graze, sleep, bleat and talk. Jumping includes crouch, takeoff, airborne tuck and landing. Sleep lowers the body and folds the legs. Bleating is visual only; story audio can control the mouth independently. Existing adult sheep and missions remain unchanged.

### Ram

Independent adult male sheep with a strong stocky silhouette, 66 layered body wool locks, dark taupe face and legs, two tapered spiral horns with individual growth ridges, horizontal pupils, short woolly tail and broad cloven hooves. Horns remain fixed to the skull while the articulated head and neck move. Modes: idle, walk, trot, run, charge, headbutt, graze, sleep, bleat and talk. Headbutting is a non-contact preview: preparatory brace, head lowering, forward thrust and recovery, with compensated hoof positions. Story scenes can supply another character and contact timing if needed. Sleep lowers the body to the ground and folds the legs. Bleating is visual only. The sheep and lamb remain independent, and existing missions are unchanged.

### Cow (Indian zebu-inspired)

Independent adult cow with a modest shoulder hump, cream and caramel coat, long swept ears, curved horns, gentle horizontal-pupil eyes, broad pink-brown muzzle, dewlap, udder, four cloven hooves and a flexible tufted tail. Continuous neck and dewlap contours follow the head; near limbs share the body coat and overlap their outlines. Modes: idle, walk, trot, run, graze, chew cud, sleep, moo and talk. Lying rest folds the legs, lowers the torso, tucks the udder upward and closes the eye. Chewing and mooing use separate jaw motion; mooing is visual only. Neutral SVG is self-contained; the existing ox and missions remain unchanged.

### Bull (Indian zebu-inspired)

Independent adult male cattle character with reddish-brown coat, exaggerated muscular shoulder hump, strong neck and chest, long curved horns, soft dewlap, dark lower legs, cloven hooves, broad muzzle and flexible tufted tail. Continuous geometry follows the articulated head, with separate shoulder shading and deforming legs. Modes: idle, walk, trot, run, lower head, paw ground, charge, graze, chew cud, sleep, moo and talk. Pawing uses the near forehoof while the other three feet remain grounded; charge uses a lowered head and faster gait. No contact partner or dust effect is included. Sleep folds the legs and lowers the torso. Mooing is visual only; story audio can drive mouth opening. Existing cow, ox and missions remain unchanged.

### Calf (Indian zebu-inspired)

Independent juvenile bovine with a tawny and cream coat, modest developing shoulder hump, rounded head, large floppy ears, small horn buds, wide pink-brown muzzle, slender articulated legs, cloven hooves and a shorter tufted tail. Neck and dewlap deform with the head, and overlapping shared-coat shapes conceal near-limb seams. Modes: idle, walk, trot, run, jump, graze, sleep, moo and talk. The jump has preparatory crouch, airborne tuck and recovery; sleeping folds the legs and lowers the body. Mooing is visual only. Neutral SVG is self-contained; adult cattle and missions remain unchanged.

### Stag (red deer-inspired)

Separate adult male deer with branching tapered antlers, chestnut coat, darker textured neck ruff, pale rump and underside, elongated narrow face, expressive amber-brown eye, independently articulated ears, slender legs and cloven hooves. The antlers use continuous hand-drawn branch silhouettes attached to the skull. Deforming torso and neck maintain the shoulder connection through head movement. Modes: idle, walk, trot, run, leap, alert, graze, sleep, bellow and talk. Leaping uses a preparatory crouch, airborne reach, landing and recovery; sleep lowers the torso and folds the legs. Bellowing is animation-only, with independently controllable jaw opening for story narration. Existing deer and missions remain unchanged.

### Red deer hind (doe)

Independent adult female deer derived from the red deer family's deforming limb system, with a smaller silhouette, antler-free head, enlarged ears, dark expressive eyes, lighter tawny coat and smooth neck. Articulated gait, leaps, alert ears, grazing, grounded sleep, call and speech. Existing deer and stag assets remain unchanged.

### Spotted fawn

Independent juvenile red deer, with a smaller body, rounder face, larger eyes and ears, cream camouflage spots, pale rump and articulated legs. Spot marks are clipped to the deforming coat and move with it. Modes: idle, walk, trot, run, leap, alert, sniff, graze, sleep, call and talk. Faster juvenile gait and ear flicks, coordinated jaw and tongue, and grounded resting pose. Existing stag, doe and deer assets are unchanged.

### Asiatic wild ass (onager)

Independent wild equid inspired by the onager, with a pale sandy dun coat, cream belly and rump, dark dorsal stripe, shorter upright ears, narrow body, short mane and dark tail tuft. Uses articulated single-hoof limb geometry and independently deforming neck, ears, tail and jaw. Modes: idle, walk, trot, run, alert, kick, graze, bray and talk. The kick animates one hind leg while the other three retain ground contact. Existing mule and donkey assets remain unchanged.

### Wild horse (Przewalski-inspired)

Independent steppe horse inspired by Przewalski's horse: stockier golden dun body, thick neck, short rounded ears, erect mane without a long forelock, dark dorsal stripe, dark lower legs, pale muzzle and longer dark tail. Continuous articulated limbs, separate four-beat gallop footfalls and suspension, diagonal trot, independent head and ear motion, grazing, alert pose, kick, neigh and talking. Domestic horse, donkey, mule and wild ass remain unchanged.

### Chestnut foal

Independent juvenile horse with a smaller rounded body, long slender legs, cream facial marking, soft dark eyes, slightly oversized ears, short chestnut mane and fluffy tail. Uses continuously articulated single-hoof limbs, a deforming neck, faster juvenile walk, diagonal trot, gallop and a separate playful jump cycle with crouch, tucked legs, flight and landing. Also includes alert, kick, graze, neigh and talk. Existing adult horses and equids remain unchanged.

### Hippopotamus

Independent grey-violet hippopotamus with a rounded barrel, broad pink-grey muzzle, high-set eyes and nostrils, small animated ears, short tail and four rounded toenails per foot. Continuous limb geometry supports grounded gait and a low sleeping pose. The jaw, teeth, tongue and mouth cavity animate together for a large yawn, grunt and speech. Modes: idle, walk, run, wade (slow stepping, without a water layer), graze, sleep, yawn, grunt and talk. Existing animals and missions remain unchanged.

### Rhinoceros (white rhino-inspired)

Independent broad-bodied grey rhinoceros with high shoulders, continuous skin folds, two tapered horns, broad grazing lips, small expressive eyes and independently moving ears. Three rounded toenails on each articulated foot. Separate threat, pawing and charging modes lower the head and change the gait; grazing, grounded sleep, snort and speech are also available. No existing animals or missions are modified.

### Giraffe

Independent giraffe with golden coat and brown polygonal patches, two ossicones, large expressive eyes, short upright mane, long articulated legs, cloven hooves and tufted tail. The neck is a continuously regenerated curved surface and its patch shapes follow the bend; leg patches follow their moving limbs. Modes: idle, walk, run, browse, drink, alert and talk. Drinking widens the front-leg stance and lowers the head toward ground level; browsing includes a short articulated tongue. Existing characters and missions are unchanged.

### Plains zebra

Independent zebra with curved black-and-white torso stripes, a dark muzzle, erect mane, expressive eyes and tufted tail. Clipped neck and leg stripe bands regenerate with the moving surfaces. Nine modes: idle, walk, trot, run, graze, alert, kick, call and talk. Existing equids and missions are unchanged.

### Crocodile

Independent olive-green crocodile with a long tapering snout, raised dorsal scutes, textured body scales, slit-pupil eyes, four splayed articulated feet and a continuous flexible tail. The tail bands and scutes deform with its silhouette. Eleven modes: idle, crawl, walk, run, swim, bask, sleep, gape, snap, hiss and talk. Swim animates the tucked legs and undulating tail without adding a water layer. Existing animals and missions remain unchanged.

### Chameleon

Independent leaf-green chameleon with crested head, textured skin, two independently tracking turret-eye pupils, opposing gripping toes and a continuously regenerated curled prehensile tail. Tail bands follow the changing silhouette. The fixed, widened tail root overlaps the rump; the body outline is interrupted at the root to avoid a visible attachment seam. Ten modes: idle, walk, crawl, climb, scan, alert, catch, color-shift, sleep and talk. Catch animates aiming and an extending/retracting tongue; the climb mode animates gripping steps and partially unrolls the tail without adding a branch. Color-shift transitions gradient stops through green, teal and warm yellow palettes. Existing characters and missions remain unchanged.

### House gecko

Independent sandy-grey gecko with a rounded head, large slit-pupil eyes, mottled coat and five padded digits on each articulated foot. A fixed, widened tail root is buried in the rump with an interrupted body outline to prevent an attachment seam; tail bands move with the flexible tail. Ten modes: idle, walk, crawl, run, climb, alert, tail-wag, lick, sleep and talk. Climb rotates the character upright and animates gripping steps without a wall layer. No other character assets are modified.

### Spider (storybook orb-weaver)

Independent brown spider with two body segments, patterned abdomen, eight eyes (two large expressive eyes and six smaller eyes), eight continuously articulated legs, pedipalps and spinnerets. Alternating four-leg support gait, vertical climbing, hanging from silk and a silk-handling spin pose. Spin produces a strand, not a complete web. Ten modes: idle, walk, crawl, run, climb, spin, hang, alert, sleep and talk. Adds the Arachnids category to the library; existing character assets remain unchanged.

### Amber scorpion

Independent amber scorpion with plated abdomen, eight articulated walking legs, two independently opening pincers and a curved five-section tail. The tail begins inside the abdomen, uses an interrupted outline for a connected silhouette, and animates its stinger with the flexible centerline. Nine modes: idle, walk, crawl, run, alert, pinch, sting, sleep and talk. Uses the existing Arachnids category. Other character assets and missions remain unchanged.

### Emerald cicada

Independent green cicada with a segmented abdomen, translucent separately articulated forewings and hindwings, individually drawn wing veins, six jointed legs, large compound-style eyes and short antennae. Nine modes: idle, walk, fly, hover, land, sing, rest, sleep and talk. Singing animates abdominal tymbal pulses and subtle body vibrations rather than a human-style singing mouth; audio is not included. Existing assets and missions are unchanged.

### Griffon vulture

Independent tan vulture with pale feather ruff, bare grey head and hooked beak. Broad wings with ten separate flight feathers on each side deform about fixed shoulder roots. Folded wings, articulated feet, feeding, grounded resting posture and expressive mouth are included. Eleven modes: idle, walk, fly, glide, soar, bank, land, feed, sleep, call and talk. Existing assets and missions unchanged.

### Indian rose-ringed parakeet (parrot)

Independent green parrot with male-style rose and dark neck ring, curved crimson beak, teal-tipped long tail, gripping toes, and two deforming wing fans with nine separate flight feathers per side. Eleven modes: idle, walk, hop, fly, glide, land, feed, preen, sleep, call and talk. Call and talk animate the beak, not audio. Existing character assets and missions remain unchanged.

### Eurasian magpie

Independent black-and-white magpie with a white shoulder patch, pale belly, black head, pointed bill, iridescent blue-green wings and six graduated long tail feathers. Both flight wings have separately generated feather shapes and white patches that follow their deformation. Twelve modes: idle, walk, hop, fly, glide, land, peck, preen, tail-flick, sleep, call and talk. Audio not included. Other character assets and missions remain unchanged.

### Common quail

Compact buff-brown quail with cream feather streaks, pale eyebrow, dark throat, short tail and rounded folded wings. Independently articulated feet and flight feathers support ground walking, running, pecking, foraging and rapid flush flight. Eleven modes: idle, walk, run, peck, forage, sleep, fly, glide, flush, call and talk. Existing partridge and other characters remain unchanged.

### Motion initialization correction

Corrected the JavaScript exponentiation expression in the mule, wild ass, wild horse, foal and zebra rigs so each script parses and registers. The studio also reports the exact missing-rig initialization error and exposes it as the disabled button's tooltip. Script cache versions were updated.
