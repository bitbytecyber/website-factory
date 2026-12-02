---
name: asset-production
description: Website Factory stage 4b. Plans, collects, generates and prepares every image, logo, font and video the site ships — client-supplied first, then commissioned or licensed, then AI-generated through the Higgsfield skills (higgsfield-generate, higgsfield-product-photoshoot, higgsfield-brandkit) or the Higgsfield connector — and logs provenance and licence in project-docs/ASSETS.md. Use after checkpoint B, whenever a page needs imagery, or before release to audit asset provenance.
---

# Asset production

Stock-looking illustrations, gradient blobs and fake dashboards are half of what makes a site read as AI-made. Real material — the client's product, place, people and work — is the strongest anti-slop tool there is. Generation fills gaps; it never fakes reality.

Owned by `agents/creative-director-agent.md` (asset role). Procedure: `workflows/04b-asset-production.md`. Setup of the Higgsfield tools: `docs/ASSETS-AND-IMAGERY.md`.

## Priority order (use the first that's possible)
1. **Client-supplied** files (ASSETS.md, `project-docs/inputs/`). Ask for what's missing (client-intake round 3) before generating anything.
2. **Commissioned** photography/illustration — recommend it to the human when the site depends on people, place or product and nothing exists. Give them a shot list.
3. **Licensed stock** with a recorded licence — only when it's specific (a real place, a real material), never generic "team meeting" photos.
4. **AI-generated** — objects, materials, textures, places, abstract scenes, product renders from the client's real product photos, and comps.
5. **Agent-made** — SVG/CSS graphics, diagrams that explain something true, typographic compositions.

## Hard rules
- **Never generate people presented as real**: no staff, founders, customers, testimonial authors or "our team" photos. Generic human presence (hands, silhouettes, crowds without identifiable faces) only if the direction needs it and it isn't presented as anyone specific.
- **Never generate** client or partner logos, certification badges, awards, screenshots of results, charts with numbers, or anything that works as proof.
- Product imagery generated from the client's real product photos must stay faithful (shape, colour, label). Show the human before using it.
- Record **every** shipped asset in ASSETS.md: source, tool and model for generated ones, prompt summary, reference images used, licence, approver.
- Credentials stay with the human: the Higgsfield CLI is installed and logged in (`higgsfield auth login`) by the human on their own machine. These rules override the Higgsfield skills' own defaults (they offer to install the CLI and avoid cost estimates). Never ask for, store or print API keys or tokens. Generation spends the human's credits — say roughly how many images you plan before a batch and get a yes.
- Fonts: self-host via `next/font/local` or use `next/font/google`; record the licence. No family from the banned-defaults list in `docs/ANTI-SLOP.md` without a written reason in DESIGN_SYSTEM.md.

## Tools
| Need | Tool | Notes |
| --- | --- | --- |
| Images, textures, objects, scenes, short video loops | `higgsfield-generate` skill (Higgsfield CLI) or the Higgsfield connector in Claude (`generate_image`, `generate_video`) | Check `higgsfield version` and `higgsfield account status` (or the connector) first; if neither is set up, tell the human what's needed (docs/ASSETS-AND-IMAGERY.md) and continue with other sources |
| Product shots (studio, lifestyle, hero banners) from real product photos | `higgsfield-product-photoshoot` | Always from the client's product images, never invented products |
| Logo exploration, palette, brand kit (when the client has no identity) | `higgsfield-brandkit` | Output is exploration for checkpoint B; the human approves the mark. Final logo shipped as SVG |
| Section comps / art direction prompts | `imagegen-frontend-web` | One image per section; feed to Higgsfield or Impeccable's generator |
| Comp plates (Impeccable comp-led build) | `impeccable:impeccable-asset-producer` agent | Only inside Impeccable's build-phase flow |
| Background removal, upscaling, reframing | Higgsfield connector tools (`remove_background`, `upscale_image`, `reframe`) or local tools | Log edits in ASSETS.md |

## Preparing files for the site
- Raster: export AVIF/WebP via `next/image` (source PNG/JPEG ≥ 2× display size in `public/images/`); set `sizes`; give LCP images `priority`.
- SVG: optimise (no embedded rasters, no fixed width/height without viewBox), `aria-hidden` when decorative.
- Alt text written with the copy (meaningful, not "image of"); decorative images `alt=""`.
- Video: muted, `playsInline`, poster frame, honours reduced motion, < 3 MB for loops.

## Quality bar
- [ ] Every image on the site has a row in ASSETS.md with source and licence.
- [ ] No generated person presented as real; no generated proof.
- [ ] Generated assets look like the chosen direction, not like a stock AI render (check against the reference board).
- [ ] Human approved generated product imagery and any generated hero image (record in ASSETS.md "Approved by").
