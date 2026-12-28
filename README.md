# FinityForge

A browser-based generator for 3D printable tabletop terrain on a 25.4 mm grid. All dimensions are in millimetres. Print a single cell to check your fit before starting a large batch.

[Open FinityForge](https://finityforge.eu/)

Choose a floor in the library, set the grid size and reverse surface, and use the flip button to inspect both faces. Drag to orbit and scroll to zoom. The preview and STL use the same mesh. Preview shading is not included in the STL.

## Surface controls

All ten floor choices work on either face without uploads. Seed (1–99) selects a repeatable pattern. For ambientCG materials, scale (0.5×–3×) controls feature size around the same center. Both sides share the settings. Each cell samples a different position. Seed 1 at 1× reproduces the reference crop on the first cell.

The four [CC0 ambientCG](https://docs.ambientcg.com/license/) displacement maps are [PavingStones049](https://ambientcg.com/a/PavingStones049), [Rock030](https://ambientcg.com/a/Rock030), [Grass004](https://ambientcg.com/a/Grass004) and [WoodFloor041](https://ambientcg.com/a/WoodFloor041). The generator loads filtered, compressed height data from this site on demand and incorporates the surface into the exported mesh.

## Tile type

Double-sided floors have tapered edges on both faces. Use the orange Flip tile button to inspect the reverse. Single-sided floors keep the same tapered underside with a smooth bottom. Their vertical sides carry the top texture to the full footprint. An ambientCG texture spans the entire single-sided grid.

## Prepare Print

Choose **Prepare Print** to put a floor on side 1. Sides 1–4 put the front, right, back or left edge down. F1 places the primary texture on the bed and F2 places the reverse on the bed. The processing panel defaults to a 0.4 mm nozzle and 0.2 mm layers. Use **Edit tile** to return without losing the design.

**Layers** samples horizontal cross sections at the midpoint of each layer and stacks them as solid slices. The final layer can be shorter to match the design height. Each outline is inset by half the extrusion width and expanded by the same radius with round joins. This estimates outside corner rounding and loss of thin features at constant line width. Sharp inside corners can remain. Top caps show the section footprint, not actual infill.

**Model** shows the original geometry. Switch views at the same layer and zoom to compare. Scroll over a corner to zoom in, right-drag to pan and use Reset view to return.

In Layers, the preview compares the rounded perimeter with the previous layer's footprint. In Model, it samples the original cuts and averages angles per triangle. Unsampled model facets use their geometric angle. Green represents vertical or upward surfaces, yellow is 45° from vertical and red is a horizontal underside or no nearby contour. The first layer is supported by the bed.

Switch to **Layer shift** to see how much of the extrusion width extends beyond the previous layer. Leave **Extrusion width** blank to use nozzle diameter, or enter your slicer's line width in millimetres. Each sampled outward offset is divided by that width and capped at 100% before averaging per triangle. Unsampled facets use the slope and layer height. Green means 0% overhang, yellow 50% and red 100%.

Low overlap estimates the share of perimeter length where outward movement exceeds half the extrusion width. The estimate omits bridges, supports, variable-width paths, material flow, infill and machine motion. Use a slicer for final verification and G-code. The layer slider only clips the preview. **Download STL** always exports the complete original mesh in the selected orientation.

## Printing

- Floors use a 7 mm body, a 3 mm central band and the FinityForge 35° edge profile. The pitch is 25.4 mm and a single tile measures 25.1 mm across. Use the matching open baseplate, which defaults to a 4 mm straight wall below the taper.
- Floors and stairs start on edge. For single-sided floors, choose F2 to put the smooth base down. Other parts start upright.
- Pillars, stairs and ladders default to 1.75 units of rise (44.45 mm). The ladder extends above the landing. Use the same rise for parts on one level.
- The pillar and stalagmite meshes are reduced versions of the FinityForge models. These designs have been checked digitally and still need physical fit testing.

## Development

Serve this directory with a static HTTP server, for example `python -m http.server 8000`. Use a modern browser with WebGL 2 and gzip DecompressionStream support. All assets are served locally.

Run `npm install` and `npm run build` after changing JavaScript. Commit the rebuilt site.js with the sources. GitHub Pages serves the root of main. The compressed model files contain a little-endian uint32 vertex count, float32 XYZ positions and uint16 triangle indices, gzip compressed.

Run `npm test` to check the heatmaps and layer geometry. The viewer uses Three.js, Lucide icons, Inter, Clipper and Earcut. Their licenses are included in this repository.
