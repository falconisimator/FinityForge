# Maintaining FinityForge

## Run and verify

Use Node 24, npm and a modern Chrome installation. Python 3 is useful for the local server and the optional catalog refresh. Start with `npm ci`. No application server or credentials are required.

| Command | What it checks or produces |
| --- | --- |
| `npm test` | Runs all test/*.mjs files with Node's test runner |
| `npm run build` | Bundles the worker, embeds it in site.js and updates the JS and CSS version strings in index.html |
| `npm run check` | Runs tests and compares a fresh in-memory build to site.js and index.html without writing them |
| `npm run offline` | Rebuilds the web files and writes the ignored standalone HTML |
| `npm run smoke` | Builds and tests that HTML in a temporary Chrome context |
| `python -m http.server 8000 --bind 127.0.0.1` | Serves the repository root in a separate terminal |
| `node smoke.mjs http://127.0.0.1:8000/` | Tests the served bundle and relative asset paths |

The smoke test uses playwright-core and an installed Chrome. Set CHROME_CHANNEL to another installed Playwright Chromium channel if necessary. It blocks third-party HTTPS requests and imports an image generated from a built-in thumbnail. Test external downloads separately. For stale bundle failures run the build again and inspect both generated changes. For missing binary resources check the HTTP root and the relative URLs. For a blank viewer check WebGL 2 and the browser console.

## Where changes belong

| Module | Responsibility |
| --- | --- |
| index.html, style.css | Controls, accessibility, responsive layout and print actions |
| app.js | Library and editor events, current design, scene, camera, mode changes and STL download |
| scenes.js | Named scene snapshots, load, replacement, deletion and tile references |
| batch.js, plates.js | Quantity and orientation controls, footprint packing, plate preview and binary export |
| library.js, layout.js | Named designs, scene controls and storage, then pure grid bounds, footprint and overlap rules |
| model.js, scene-view.js | Shared mesh creation, then scene camera, picking and per-design resource lifetime |
| settings.js | Persistent preferences, numeric bounds, defaults and restoration |
| appearance.js, paint.js | Color controls and async suggestions, then palette and brush calculations on vertex colors |
| profile.js | Shared floor, baseplate and structure seat dimensions |
| surfaces.js | Procedural relief, local and built-in map registration, sampling, normalization and continuous tops |
| geometry.js | Indexed floors and baseplates, face cuts, shoulder rings and paint metadata |
| structures.js | Decode and cache bundled structures, adapt feet and scale rise |
| textures.js, texture-store.js | Catalog, import and download UI, then transactional metadata and pixel storage |
| archive.js, sample.js, thumbs.js | ZIP member selection, local 3D sample rendering and baked icons |
| processing.js | Print settings, validation, analysis scheduling, heatmap selection, bridge summary and clipping controls |
| preview.js | Bed rotations, disposable GPU buffers, heatmap shader and worker lifetime |
| worker.js, slice.js | Worker messages and triangle cuts at layer midpoints |
| layers.js, bridges.js | Closed contours, bead mesh, previous-layer support and anchored span classification |
| build.mjs, catalog.py | Browser and offline packaging, and optional catalog generation |

## Data flow and invariants

**Design.** The library registers saved maps before restoring the active entry. Selection restores validated parameters, then update prepares maps or awaits the structure. A version counter prevents a slow result replacing a newer choice. Dispose obsolete geometry and materials. The source mesh is centered for viewing. Flip changes the view of the design. Export uses a fresh transform for the chosen bed orientation.

**Geometry.** Coordinates are millimetres with Z up. The profile uses a 25.4 mm pitch and a 25.1 mm exterior. The taper is 35° from vertical, expressed as a 55° slope from horizontal. Preserve the 0.50 mm shoulder and 0.20 mm lateral clearance. Relief is a positive recess from a 7 mm envelope with a 3 mm maximum per face. Single tops share a continuous field and have a 0.4 mm external chamfer. Reversible cells intersect the relief with each seat plane. Duplicate positions along paint boundaries are deliberate. Check closed edges by position after STL conversion.

**Paint.** Geometry records front grids and bevels in userData.paint and the second set in userData.paint.reverse. Reverse brush heights increase toward negative Z. Saved tiles carry paint and reversePaint. Older snapshots fall back to their primary colors. The brush mask distinguishes unpainted walls, base-only bevels and raised detail. Color changes must leave positions and indices unchanged. Structure paint uses signed angles across indexed triangle edges. The cached mask excludes grid contact triangles at the feet and upper pillar socket. structures.js duplicates vertices at shared paint boundaries before scaling the rise so colors cannot interpolate across the seam. Each pillar style uses its own paint key. Older structure records lack the structurePaint marker and must ignore the previously hidden global switch. Suggestions are cached separately from chosen paint. Abort stale color requests when changing textures.

**Print.** preview.js expands indices into a private Float32 triangle buffer, rotates it and transfers a bed-aligned copy to the worker. The worker emits progress, per-triangle angles and shifts, and the printed layer data. Each printed vertex has five floats in XYZ, angle and shift order. Separate arrays hold indices, cumulative index ends and signed bridge scores. Positive scores measure spans, negative scores measure reach, and an unanchored loop uses a large negative sentinel. The runs array contains per-layer maxima and unanchored counts. Changing limits recolors existing data. Stop old workers on replacement or exit. The layer slider changes only the preview draw range or shader cut.

**Storage.** localStorage key `finityforge.settings.v1` contains active, single, shared floor parameters, parameters by structure or plate, bed preferences per group, print inputs, metric, model and bridge limits. The paint switch and default filament are global. Prefixes `paint-`, `reversePaint-`, `palette-`, `filament-` and `usage-` are keyed by entry. Keep identifiers stable and migrate old settings before writing new formats. IndexedDB `finityforge-textures` version 1 has library and pixels stores keyed by cg-ID or local-UUID. Save and delete both in one transaction. Keep raw map pixels out of localStorage. Only compact tile and scene thumbnails accompany snapshots. The 3D thumbnail uses a representative 1×1 at seed 1 and default scale. Previously stored height-map thumbnails are only a fallback if rendering fails.

**Scene builder.** localStorage keys \`finityforge.tiles.v1\` and \`finityforge.scene.v1\` hold named snapshots with thumbnails and one grid with placements referencing snapshot IDs. The board origin is lower left. Rotation is clockwise in quarter turns. Derived cell dimensions and layer membership are recomputed on load. Baseplate tops meet the shoulder at seat minus 7 mm in scene coordinates. The scene shares geometry and material per design, disposing them on last removal or close. Saved textures still reference IndexedDB. Guard both primary and reversible back maps against removal. Run test/layout.mjs and the browser smoke test when changing these contracts.

Named layouts use `finityforge.scenes.v1`, separate from the autosaved draft. Capture an immutable copy of placements and a fitted scene preview. Preserve references to tile IDs and check both the draft and named layouts before deleting a tile.

**Batch prints.** Count by saved tile ID. Use the same bed orientations as the generator. Measure the rotated mesh before packing and move its minimum point to the assigned XY origin at Z zero. Shelf packing starts a new plate at the bed boundary or when adding the next part would exceed two million triangles. Each download rebuilds only that plate and shares geometry for repeated designs. Run test/plates.mjs for binary coordinate and spacing checks.

## Common changes

1. **Add a control.** Define its range once in settings.js and use the key in app.js. Test default, extreme, off-step and missing values. Add print-only inputs in index.html and wire them in processing.js. Update the filename if distinct physical outputs would otherwise be confused.
2. **Add a floor.** Pick a stable key. Add a procedural function or a bundled map with crop and depth in surfaces.js. Bundled textures are gzip-compressed 1024² unsigned grayscale bytes, row-major. Add a square transparent icon to thumbs.js. Check primary and reverse, single and double, seed, scale, multi-cell seams, paint and STL.
3. **Add a structure.** models/*.bin is gzip around a little-endian uint32 vertex count, float32 XYZ triples, then uint16 triangle indices. Keep foot corners at source Z 0 and 2, one pitch apart for multiple feet. Register the style or category, default rise and fixed connection regions, add an icon and check minimum and maximum rise against the baseplate. Preserve original authoring files separately.
4. **Refresh search.** Run `python catalog.py` with network access. Inspect the resulting catalog.bin before committing. Its gzip JSON rows are ID, title, source kind and space-separated tags. Test one displacement, a color estimate and a failed download followed by ZIP import. The script refreshes metadata only.
5. **Change analysis.** Add a small synthetic example in test/slice.mjs or test/layers.mjs first. Include inward steps, gaps or short anchors as applicable. Keep shader thresholds, labels and README examples synchronized. Test a real texture on an edge as well as a flat face.

## Release checklist

- Run `npm run build` and `npm run check` before the smoke command, which itself rebuilds. Run the served test too. Inspect desktop and narrow layouts, including the sticky download controls.
- Check `git diff --check` and the changed file list. Include generated site.js and the updated versioned references in index.html. Keep CNAME and third-party notices intact.
- GitHub Pages serves main directly. When publishing is authorized, verify the deployed HTML points to the expected bundle and retest the published page. A rollback should revert source, assets and generated output together and pass the same checks.
- Record physical fit separately. Browser and mesh checks cannot certify tolerances, material behavior or unsupported spans on a particular printer.

## Analytics

Leave the goatcounter-site meta content in index.html empty to disable collection and hide the prompt. After confirming ownership of the dashboard, enter just its subdomain code (the part before .goatcounter.com). Never add credentials. Rebuild and run npm run smoke. The analytics browser test serves the local build on a simulated production origin, intercepts every request and tests consent, reload and withdrawal without submitting data.

Keep all event names in the analytics.js allowlist. Only send the fixed home path and predefined events via the [count endpoint](https://www.goatcounter.com/help/pixel). Never pass arbitrary strings or error details. Tile selections use tile- prefixes, with external textures grouped as ambientcg or imported. Library, scene, save, print, Ko-fi and error events count actions. Each stl-pieces-N event represents one download initiated with N pieces. Multiply N by total occurrences to estimate pieces. Each distinct bed orientation and sidedness counts once per exported plate. These counts cannot establish successful prints or completed file transfers.

The public header reads /counter/ paths independently of consent. Only opt-in enables writes to /count. Keep tile weights stable. The all-time total sums tiles-exported-N counts multiplied by N. These groups encode floor copies separately because the older stl-pieces-N events also include structures and baseplates. Show a dash if any group is unavailable. Test with intercepted requests to avoid adding synthetic traffic.

## Baseplate clips

The optional plate setting connector uses plain or clip. Keep the minimum straight wall in sync through minWall in connectors.js. Recesses replace only outside bottom faces. Both halves of the joint derive from profile.js, with one clip per chosen cell pair. The connector is a separate accessory STL and does not occupy a scene cell. Run node --test test/connectors.mjs to verify mesh closure, slot counts, storage defaults and tile clearance. Check actual fit and bridge sag on a physical print before changing the nominal grip.
