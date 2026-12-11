# Umto raster anchor sets

Three reusable Little Panth locations. Each pair shares the architecture, lighting and palette, with a front wide for entrances/crossings and a modest alternate angle for dialogue.

| Location | Establishing wide | Dialogue angle |
|---|---|---|
| Village courtyard | [Wide](village-courtyard/wide.webp) | [Dialogue angle](village-courtyard/dialogue-angle.webp) |
| Gurdwara courtyard | [Wide](gurdwara-courtyard/wide.webp) | [Dialogue angle](gurdwara-courtyard/dialogue-angle.webp) |
| Langar hall | [Wide](langar-hall/wide.webp) | [Dialogue angle](langar-hall/dialogue-angle.webp) |

All six are 1672 × 941 WebP plates, approximately 16:9; the existing vector anchor sets are unchanged. No actors, furniture in the walk lane, or baked-in text. [Manifest](manifest.json) gives sample stage coordinates, not a collision map. Composite Umto rigs, contact shadows, captions and any credited signage on separate layers. Keep walk paths across the open floor rather than up the perspective of the distant path unless you author depth scaling. Cut between angles at a story beat; do not interpolate perspective or mirror the location. Avoid heavy digital punch-ins; use the matching dialogue plate.

## Artwork generation

Generated with built-in ImageGen using the existing vector anchor art as the layout reference and the Little Panth Biji courtyard as a style reference. Matching angles referenced their corresponding generated wide. Then encoded to WebP without upscaling. Prompt set: [generation-prompts.md](generation-prompts.md).

## More episode locations

[Village and city episode pack](episode-pack/README.md): homes, classrooms, school courtyards, kitchens, a field path, a park, a grocery interior, and four horizontal market loops.

[Connected story locations](story-locations/README.md): six paired sets for rail travel, a clinic, a library, a community hall, canal scenes and an old-town evening.
