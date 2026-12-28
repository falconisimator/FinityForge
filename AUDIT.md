# FinityForge code audit

Baseline [779260d](https://github.com/falconisimator/FinityForge/commit/779260dd7ac9bfd9788053d935e8195828d47ce2). This review covered first-party JavaScript, the worker and shaders, HTML and CSS, packaging, catalog generation, storage and tests. Generated code was checked by rebuilding. Binary assets were exercised through their loaders. Third-party internals, asset authorship, physical print quality and hosting settings were outside this review.

## Findings and changes

| Finding | Resolution | Verification |
| --- | --- | --- |
| UI limits and saved values had separate numeric definitions | settings.js supplies one schema for editor and restore | Boundary, off-step, invalid settings and deleted map tests |
| Bridge forced Layers after returning to another metric, despite a saved Model preference | processing.js restores the preferred view outside Bridge | Browser test switches from Model through Bridge to Shift |
| A slow map read could populate a newly registered key with old bytes | surfaces.js checks loader identity and only clears its own pending task | Delayed resolution after delete and reimport |
| Template strings interpolated map names into options | app.js creates Option nodes with text values | Imported map selection and restoration in Chrome |
| Stored ZIP entries lacked length and directory boundary checks | archive.js checks ranges before slicing | Malformed ZIP tests and real ZIP fallback |
| Geometry mixed interface dimensions, structure decoding, texture caching and meshing | profile.js owns fit, structures.js owns models, surfaces.js owns relief, geometry.js assembles floors and plates | Geometry tests and baseline comparisons |
| One app file managed paint, print controls, persistence and scene changes | appearance.js and processing.js own panel behavior, texture-store.js owns IndexedDB transactions | Browser and numeric tests |
| Hand-maintained cache strings and an external offline script could drift | build.mjs derives content versions, checks generated output and packages the offline page | Clean npm install, bundle comparison, served and offline smoke runs |
| Catalog validation depended on Python assertions | Explicit errors and replacement only after validation | Syntax checked. Live catalog regeneration was intentionally skipped to preserve the published dataset |

## Evidence

- All 22 existing tests remained passing. Four new tests cover settings, orientations, asynchronous map replacement and malformed archives.
- A one-time comparison with the baseline checked positions, vertex colors where present and triangle indices. All 46 comparisons matched. The sample comprised ten floor styles and the plate with both single flags on a 2×1 grid, plus eight structure variants at minimum, default and maximum rise. Plate geometry ignores the single flag.
- Chrome exercised all structure categories, a plate, a bundled map, paint persistence, orientation changes, invalid layer height, the print worker, bridge mode, layer clipping, complete binary STL download, local import, reload and mobile removal.
- Separate manual-workflow browser checks exercised PaintedBricks001, the Bricks001 ZIP fallback, a color estimate and most-used shortcuts. External availability can change.

## Remaining limits

- At large grid sizes and very fine layer heights the worker and GPU hold multiple geometry buffers. There is no measured memory ceiling for low-memory mobile devices. Profile these cases before increasing the limits.
- Browser checks used Chrome with software WebGL available. Other engines, real mobile GPUs, accessibility with assistive technology and physical fit need independent validation.
- The layer model estimates exterior support. It does not simulate full toolpaths or materials. Keep comparison cases small and check actual slicing before printer-specific changes.
- Bundled thumbnails and compressed structures are committed assets. Their original modeling and baking pipelines are not reproducible from this repository alone. Retain source artwork and record provenance when replacing assets.

See [CONTRIBUTING.md](CONTRIBUTING.md) for reproduction commands and module contracts.
