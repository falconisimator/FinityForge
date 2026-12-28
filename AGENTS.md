# Working on FinityForge

Read README.md for user behavior and CONTRIBUTING.md for contracts before changing a subsystem. Check the current diff first. Keep unrelated work intact.

- Work in source modules. Never hand-edit site.js or its embedded worker. Run `npm ci` on a fresh checkout. After JS or CSS edits run `npm run build`, then `npm run check`. Include changed site.js and index.html with the source.
- Follow the existing ES module style. Use named exports, single quotes, no trailing semicolons and one space per indentation level. Keep math independent of the DOM. Keep UI control wiring out of geometry and worker code.
- Dimensions are millimetres, Z is up and profile.js owns the shared fit. Preserve both mating parts and the regression fixtures when changing seats. Explain intentional dimensional changes.
- Preserve saved identifiers and local data. Test new settings with missing, invalid and old values. Treat imported names as text. Never require a new download for a previously saved texture.
- Keep designer geometry separate from paint, print visualization and layer clipping. The binary STL always contains the complete oriented source mesh.
- For UI, persistence, worker or export changes run `npm run smoke` with Chrome. For HTTP verification use `node smoke.mjs http://127.0.0.1:8000/` against a running server. Report skipped checks and physical-print assumptions explicitly.
- Review `git diff --check` and the file list. Keep the offline HTML, local browser profiles and screenshots out of commits. A push to main publishes to the live site. Follow the user's release instructions.
