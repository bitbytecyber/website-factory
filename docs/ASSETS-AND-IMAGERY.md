# Assets and imagery

Real material is the strongest defence against a generic site: the client's product, place, people and work. This guide covers where assets come from, how AI generation (Higgsfield and others) fits in, fonts, and how every file is logged. Skill: `.agents/skills/asset-production`. Workflow: `workflows/04b-asset-production.md`.

## 1. Order of preference

1. **Client-supplied**: logo files, guidelines, photos, product shots, screenshots, video. Asked for in intake round 3. Raw files go in `project-docs/inputs/` (gitignored).
2. **Commissioned**: a photographer or illustrator, when the site depends on people, place or product and nothing usable exists. The agent writes a shot list (subject, framing, aspect ratio, where it's used).
3. **Licensed stock**: only specific images (a real place, a real material), with the licence recorded. Never generic "team meeting" or "handshake" photos.
4. **AI-generated**: objects, materials, textures, places, abstract scenes, product renders based on the client's real product photos, and design comps.
5. **Agent-made**: SVG and CSS graphics, diagrams that explain something true, typographic compositions.

## 2. Rules for generated imagery

- **No people presented as real**: no staff, founders, customers, testimonial authors or "our team" photos. Non-identifiable human presence (hands, silhouettes) only when the direction needs it and nobody is implied.
- **No generated proof**: no client logos, badges, awards, certificates, dashboards with numbers, or result screenshots.
- **Faithful products**: product images generated from the client's real photos keep shape, colour and label. The human approves them before use.
- **Logged**: every generated asset gets a row in `project-docs/ASSETS.md` (tool, model, prompt summary, reference images and who owns them, date, approver).
- **Credits are the human's money.** Before each batch, the agent lists the images it plans and an approximate credit cost, and waits for a yes. This factory rule overrides the Higgsfield skill's "don't pre-estimate cost" default.
- **Comps are not page images.** Design comps (checkpoint C) are references; shipped images are produced separately.

## 3. Higgsfield

Installed skills (pinned in `skills-lock.json`, MIT, source github.com/higgsfield-ai/skills):

| Skill | What it does here |
| --- | --- |
| `higgsfield-generate` | Images, short video loops, 3D (GLB), audio. Hero art, textures, section imagery, OG images |
| `higgsfield-product-photoshoot` | Studio, lifestyle and hero-banner shots **from a real product image** |
| `higgsfield-brandkit` | Logo marks, palettes, type and brand boards when the client has no identity yet (exploration for checkpoint B; the final logo ships as SVG). Needs Python 3; ImageMagick, rsvg-convert and LibreOffice are optional, for brandbooks |

Not installed: `higgsfield-websites`. It builds and deploys on Higgsfield's own React/TanStack/Cloudflare stack, which conflicts with this repo.

### Option A: Higgsfield CLI (works with any agent that can run shell commands)
The human does this once, on their own machine:

```bash
curl -fsSL https://raw.githubusercontent.com/higgsfield-ai/cli/main/install.sh | sh   # read the script first if you like
higgsfield auth login        # interactive; needs a Higgsfield account with credits
higgsfield account status    # check
```

The skills will offer to run the installer themselves. In this factory the human runs it, so nothing is installed or logged in on their behalf. On Windows, run it from WSL or Git Bash. The installer's native Windows support was not verified here; if it fails, use option B.

### Option B: Higgsfield connector in Claude
In Claude (desktop or claude.ai), add the Higgsfield connector under Connectors and sign in. The agent then has tools such as `generate_image`, `generate_video`, `remove_background`, `upscale_image` and `reframe` without a CLI. The same rules apply. Download kept results into `public/images/` and log them.

### Prompting for site imagery
- Start from the approved direction: palette, material language, light, lens. Attach the comp or reference-board images when the tool supports references.
- Ask for **one subject per image** at ≥ 2× its display size and in the aspect ratio of its slot.
- Prefer specific, physical subjects ("brushed aluminium enclosure on raw concrete, raking morning light") over abstractions ("innovation, technology").
- Reject anything that looks like a stock AI render: glossy blobs, purple-blue gradients, floating particles, hologram UIs.

## 4. Other image routes

| Route | When |
| --- | --- |
| `imagegen-frontend-web` skill | Section-by-section comp prompts; render with Higgsfield or another image tool |
| Impeccable comp-led flow (`reference/new-work-comp.md`, `reference/visualize.md`) | Direction comps and "plates" when an image tool is available to the agent; its asset producer agent cuts plates from the approved comp |
| Codex built-in image generation | When Codex is the agent; same rules |
| Figma (connector, `figma:*` skills) | When the human designs in Figma |

## 5. Fonts

- Free, less-used: Fontshare, Velvetyne, Google Fonts beyond the defaults banned in `docs/ANTI-SLOP.md`.
- Paid: Klim, Grilli Type, Pangram Pangram, Commercial Type, Dinamo. Check that the licence covers **web self-hosting** and the expected traffic; the client buys it.
- Self-host with `next/font/local`:

  ```ts
  import localFont from "next/font/local";
  export const display = localFont({ src: "../../public/fonts/Display-Variable.woff2", variable: "--font-display", display: "swap" });
  ```
- Record family, foundry, licence and files in ASSETS.md § Fonts.

## 6. Preparing files

- Raster images: source PNG/JPEG at ≥ 2× display size in `public/images/`, served through `next/image` (AVIF/WebP), with `sizes`; LCP image gets `priority`.
- SVG: optimised, `viewBox` kept, `aria-hidden="true"` when decorative.
- Video: muted, `playsInline`, poster frame, paused under `prefers-reduced-motion`, loops < 3 MB.
- Alt text is written with the copy: what the image shows that matters, not "image of". Decorative images get `alt=""`.
- CSP: new external image or font origins must be added to the right directive in `next.config.ts`. Prefer self-hosting.

## 7. Legal

- Keep proof of every licence (stock, fonts, commissioned work) with the client's records. ASSETS.md says where.
- Model and property releases are needed for commissioned photos of identifiable people or private places.
- Some jurisdictions and platforms require disclosure of AI-generated imagery. Note generated assets in ASSETS.md, and check the client's legal requirements at intake (round 6).
