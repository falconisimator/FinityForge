# FinityForge

A browser-based generator for 3D printable tabletop terrain on a 25.4 mm grid. All dimensions are in millimetres. Print a single cell to check your fit before starting a large batch.

[Open FinityForge](https://finityforge.eu/)

Choose a floor in Tile generator and set its grid size. Use **Flip tile** to edit the reverse. Selecting a floor in the sidebar or texture browser changes the visible face. The Reverse face dropdown also works from the front. Drag to orbit and scroll to zoom. The preview and STL use the same mesh. Preview shading is not included in the STL.

## Joining baseplates

In **Baseplate → Grid edges**, select **Clip slots** for both grids. The straight wall must be at least 3.5 mm. Selecting slots raises shorter walls to that minimum. Match wall heights across grids. Download the connector with **Connector STL** and print the baseplate through **Prepare Print**, underside down (F2). Print the clip as supplied with the U lying flat. Each outer cell edge bridges 3.6 mm. Existing designs stay plain unless you enable slots.

Turn both grids upside down and align the recesses. Press one U over both rails near each end of the joint, or one for a single-cell seam. Seat the crossbar flush or slightly recessed. Keep clip jaws clear of supports entering from below. Test the fit on a small pair first. These clips align tabletop grids and are not intended for lifting an assembly.

## My tiles and Scene builder

Choose **Save to library** in Settings and give the configuration a unique name. The library stores the dimensions, surfaces, seed, scale, structural options, paint and filament appearance. Print preferences remain separate. Choose **Library** in the header to browse saved tiles. Select a configuration and choose **Open in generator** to edit or print it, or **Use in scene** to place it. Save edits under a new name to keep the original.

Open **Scene builder** and choose a saved tile on the left. Click a grid cell to place the lower-left corner of its footprint. Place copies with more clicks. Rotate in quarter turns or flip reversible floors before placing. Top view helps with precise placement. Drag to orbit, right-drag to pan and scroll to zoom.

- The grid starts at 6 × 6 and can be resized from 1 to 12 cells on either axis. Each cell represents 25.4 mm.
- Baseplates occupy a separate layer under floors and structures. Terrain pieces cannot overlap. The parts list counts whole pieces.
- Use Erase to remove one piece, Undo to restore a previous edit, or Clear to empty the board. Remove a piece from the scene before deleting its configuration. Saved configurations keep their imported textures in use.
- The working layout autosaves as a draft. Choose **Save scene** to create a named snapshot. In **Library → My scenes**, load a snapshot to edit it or start a new scene. Save under another name for a copy. Replacing an existing name requires confirmation.
- Loading a scene replaces the working draft. Undo can return to the previous layout during the session. Saved layouts keep their tiles in use. Delete or update referencing scenes before deleting those tiles. All data is local to this browser and site. Clearing site data removes it.

## Batch printing

Choose **Prepare print** on a saved scene or in Scene builder for counts including baseplates. The **My tiles** button for preparing prints starts with one copy of the selected design and zero of the others. Set how many copies of each tile you want and which side goes down. Rotating or flipping a design in a scene does not create another print type.

Enter usable bed dimensions and spacing in millimetres. Defaults are 220 × 220 mm with 5 mm gaps. Allow room for brims and excluded areas. **Arrange plates** lays out the oriented bounding boxes in rows. Select each plate to download its binary STL. Complex batches may be split across additional plates to limit memory use. The top view shows footprints. Use the generator for individual overhang analysis and your slicer for print verification and G-code.

## Surface controls

All ten built-in floor choices work on either face without uploads. Seed (1–99) selects a repeatable pattern. For ambientCG materials, XY scale (0.5×–3×) controls feature size around the same center. Vertical scale (0.25×–2×) changes texture depth on both faces, with a 3 mm limit per face. The 7 mm height and seating lip stay fixed. Seed 1 at 1× reproduces the reference crop on the first cell.

The four [CC0 ambientCG](https://docs.ambientcg.com/license/) displacement maps are [PavingStones049](https://ambientcg.com/a/PavingStones049), [Rock030](https://ambientcg.com/a/Rock030), [Grass004](https://ambientcg.com/a/Grass004) and [WoodFloor041](https://ambientcg.com/a/WoodFloor041). The generator loads filtered, compressed height data from this site on demand and incorporates the surface into the exported mesh.

## Texture library

The tile library uses matching square cards. Downloads and imports show a generated 1×1 sample at default scale and seed, including textures saved before this update. Catalog entries still use ambientCG images until downloaded.

The sidebar shows three shortcuts ranked by how often you select a texture for either face in this browser. Recent choices win ties. Built-in textures fill unused spots until you make selections. Reloading a tile and adjusting settings do not count as selections.

Open **Search ambientCG** to search the full library by name, ID or tags. Click a title to visit the source. **Download & use** fetches the selected ambientCG surface preview and stores a 1024 × 1024 grayscale height map in this browser's IndexedDB. Entries marked **Estimated from color** use brightness as an approximation when no displacement map is listed. Atlas and decal maps can contain several motifs or blank regions.

When a preview is unavailable, download the linked 1K ZIP and choose **Import ZIP or image**. FinityForge extracts the displacement, height or color map locally. Use the same control for other PNG, JPG or WebP height maps. Images are resized to a square and processed on the device. **Downloaded** filters results to local downloads and imports. Use **PNG** to export a height map or **Remove** to delete its local copy and preferences. Built-in presets stay available. Clearing site data removes local copies.

The static index covers materials, atlases and decals with a compatible surface preview. To refresh it, run `python catalog.py` and publish the resulting `catalog.bin`. It uses the [ambientCG assets API](https://docs.ambientcg.com/api/v3/assets/). Thumbnails and selected maps are requested from ambientCG's media hosts. The four original maps remain bundled.

## Tile type

Double-sided floors have tapered edges on both faces. Use the orange Flip tile button to inspect the reverse. Single-sided floors keep the same tapered underside with a smooth bottom. A 0.4 mm chamfer at 45 degrees follows the textured top around the outside edge only. An ambientCG texture spans the entire single-sided grid.

## Saved settings

The designer reopens the most recent tile. The browser stores floor settings, individual structure and baseplate settings, bed orientation by group, print dimensions, heatmap mode, preview mode and bridge limits locally. Reset restores the current tile's defaults and keeps print preferences. Clearing site data removes saved settings. If browser storage is blocked, the designer still works for the current page.

## Filament color

Set **Global default** to change the preview color for all floors, structures and baseplates. **This tile** overrides it for the selected library entry. Choose **Use global default** to remove that override. The browser remembers both settings. Filament color affects only unpainted surfaces in the designer.

## Paint preview

Turn on **Paint preview** in floor or structure settings to choose a base coat and drybrush color. Coverage controls how strongly raised details pick up the drybrush. Each face is painted down to the bottom of its bevel. Walls and single-sided undersides retain the filament color. Flip a reversible tile to change the reverse paint and get color suggestions for its texture. Front and reverse colors and coverage are saved independently by texture, including when both faces use the same material. The preview switch applies across floors. Resetting a tile keeps your paint and print preferences. Print analysis and STL exports ignore paint.

Pillars, stalagmites, ladders and stairs use the same controls. Drybrushing picks out convex edges and ridges in every direction. The grid interfaces retain their filament color, including each tapered foot, its flat shoulder and the upper pillar socket. Each pillar style remembers separate paint colors and coverage. Saved structures retain their appearance in the library and scene builder. Structures saved before this feature stay unpainted until you open, paint and save a new configuration.

For ambientCG textures, **Use suggested colors** applies a pair derived from darker and lighter regions of the color map. The preview uses a local ZIP color image when available or fetches the ambientCG color preview on first use and caches the pair. Suggestions leave your custom colors untouched until you apply them.

## Prepare Print

Choose **Prepare Print** to restore the saved orientation for that group. Floors initially use side 1. Sides 1–4 put the front, right, back or left edge down. F1 places the primary texture on the bed and F2 places the reverse on the bed. The processing panel defaults to a 0.4 mm nozzle and 0.2 mm layers. Use **Edit tile** to return without losing the design.

**Layers** shows one outer loop per island. Each horizontal section is sampled at mid-height and inset by half the extrusion width. The preview sweeps a single round bead along the exterior path, leaving the center open. It omits inner walls, separate hole perimeters, infill and solid skins. The last layer can be shorter to match the design height.

**Model** shows the original geometry. Switch views at the same layer and zoom to compare. Scroll over a corner to zoom in, right-drag to pan and use Reset view to return.

In Layers, the preview treats the area inside each previous outer perimeter as supported. Inward steps stay green. Gaps between separate islands remain unsupported. This outer-loop estimate ignores internal cavities and infill. In Model, it samples the original cuts and averages angles per triangle. Unsampled model facets use their geometric angle. Green represents vertical or upward surfaces, yellow is 45° from vertical and red is a horizontal underside or no nearby contour. The first layer is supported by the bed.

Switch to **Layer shift** to see how much of the extrusion width extends beyond the previous layer. Leave **Extrusion width** blank to use nozzle diameter, or enter your slicer's line width in millimetres. Each sampled outward offset is divided by that width and capped at 100% before averaging per triangle. Unsampled facets use the slope and layer height. The gradient is green at 30% shift, yellow at 60% and fully red from 90% through 100%.

Low overlap estimates the share of perimeter length where outward movement exceeds half the extrusion width. Low overlap counts unsupported length even where a short bridge may print well. It omits generated supports, variable-width paths, material flow, infill and machine motion. Use a slicer for final verification and G-code. The layer slider only clips the preview. **Download STL** always exports the complete original mesh in the selected orientation.

### Bridge view

Select **Bridge** for a length-based estimate on the outer loop. An anchor requires the bead center to lie over the previous layer for at least one continuous extrusion width. This approximates 50% overlap on parallel lines. The preview groups the remaining perimeter into runs between anchors, including runs crossing the loop start.

- A nearly straight run uses its full length between anchors. The path must stay within half an extrusion width of the chord, with at most half a width of extra path length.
- For a bend or projecting tip, lever length is the distance along the path to the nearer anchor. A loop with no qualifying anchor is red.
- Yellow marks the selected limit and red starts at twice the limit. The initial limits of 5 mm for a bridge and 1 mm for a lever are visual reference values. Tune them for your printer and material.

**Inspect layer** moves the slider to the highest relative risk, prioritizing unanchored loops. The summary covers the whole print. The preview cannot predict actual sag, strand tension or the print order chosen by your slicer.

## Printing

- Floors are 7 mm thick on a 25.4 mm pitch. Each 25.1 mm tile rests on a 0.50 mm flat shoulder above the existing baseplate rail. The 35° taper has 0.20 mm clearance per side and a depth of 1.572 mm, matching the Flat-seat-0.20 trial. Reversible floors have seats on both faces and a 3.857 mm central band. Single-sided floors have the seat underneath. The matching open baseplate defaults to a 4 mm straight wall below the taper.
- Floors and stairs start on edge. For single-sided floors, choose F2 to put the smooth base down. Other parts start upright.
- Pillars, stairs and ladders default to 1.75 units of rise (44.45 mm). The ladder extends above the landing. Use the same rise for parts on one level.
- Every structure has the same 0.50 mm flat seating lip and 0.20 mm side clearance as the floors. Stairs have a seat under each cell. The upper pillar support retains its original profile.
- The pillar and stalagmite meshes are reduced versions of the FinityForge models. These designs have been checked digitally and still need physical fit testing.

## Development

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run check
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local generator](http://127.0.0.1:8000/). The checked-in bundle runs without a build. After editing JavaScript or CSS, run `npm run build` and then `npm run check`. Run `npm run smoke` with Chrome installed to exercise the editor, worker, export and texture library. GitHub Pages serves the root of main.

`npm run offline` builds **FinityForge-offline.html**. It includes the font, geometry, built-in maps and search index. Catalog photos, new remote maps and online color suggestions still use the network. A modern browser needs WebGL 2 for the viewer, DecompressionStream for compressed assets and IndexedDB for saved textures. Local file storage behavior depends on the browser.

See [the maintainer guide](CONTRIBUTING.md) for module responsibilities, file formats, tests and releases. [AGENTS.md](AGENTS.md) gives coding assistants a short starting checklist. [The audit report](AUDIT.md) records the review scope, evidence and remaining risks.

Three.js, Lucide, Inter, Clipper and Earcut licenses are included in this repository.

## Optional usage analytics

When configured on https://finityforge.eu, FinityForge asks before sending any analytics to [GoatCounter](https://www.goatcounter.com/help/privacy). Use the shield in the header to change your choice. The choice is stored in this browser. Offline builds and local previews never send analytics.

Opting in shares visits, feature usage, built-in tile selections, export quantities, print orientations, generic error categories and Ko-fi clicks. GoatCounter receives the browser information and IP address used to estimate visits and country. Files, names, search terms, scene contents and saved configurations stay out of analytics.

The live header reads public totals from GoatCounter for everyone. These requests omit cookies and referrers. Only opted-in visitors contribute page views and export events. The seven-day view count excludes feature events. Tiles exported counts floor tile copies in initiated STL downloads since the counter launched, including repeated exports and batches. Each floor piece counts once regardless of dimensions. Counts may lag by hours and a dash means a total is unavailable.
