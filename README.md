# FinityForge

A browser-based generator for 3D printable tabletop terrain on a 25.4 mm grid. All dimensions are in millimetres. Print a single cell to check your fit before starting a large batch.

[Open FinityForge](https://finityforge.eu/)

Choose a floor in the library, set the grid size and reverse surface, and use the flip button to inspect both faces. Drag to orbit and scroll to zoom. The preview and STL use the same mesh. Preview shading is not included in the STL.

## Printing

- Floors use a 7 mm body, a 3 mm central band and the FinityForge 35° edge profile. The pitch is 25.4 mm and a single tile measures 25.1 mm across. Use the matching open baseplate, which defaults to a 4 mm straight wall below the taper.
- Floors and stairs export on edge. Use a brim if needed. Other parts export upright. Check overhangs and dimensions in your slicer.
- Pillars, stairs and ladders default to 1.75 units of rise (44.45 mm). The ladder extends above the landing. Use the same rise for parts on one level.
- The printable textures are original procedural patterns. The pillar and stalagmite meshes are reduced versions of the FinityForge models. These designs have been checked digitally and still need physical fit testing.

## Development

Serve this directory with a static HTTP server, for example `python -m http.server 8000`. Use a modern browser with WebGL 2 and gzip DecompressionStream support. All assets are served locally.

Run `npm install` and `npm run build` after changing JavaScript. Commit the rebuilt site.js with the sources. GitHub Pages serves the root of main. The compressed model files contain a little-endian uint32 vertex count, float32 XYZ positions and uint16 triangle indices, gzip compressed.

The viewer uses Three.js, Lucide icons and Inter. Their licenses are included in this repository.
