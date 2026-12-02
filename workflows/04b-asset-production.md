# Workflow 04b — Asset production

| | |
| --- | --- |
| **Agent** | `agents/creative-director-agent.md` (asset role) |
| **Skills** | `asset-production`; third-party `higgsfield-generate`, `higgsfield-product-photoshoot`, `higgsfield-brandkit`, `imagegen-frontend-web` (all optional) |
| **Entry** | Intake round 3 and 5 answered · checkpoint B for anything generated in the chosen direction |
| **Output** | `project-docs/ASSETS.md` complete, files in `public/images/`, `public/brand/`, `public/fonts/` |
| **Next** | 05 Implementation (assets can keep arriving during 05; every one is logged) |

## Steps
1. From SITEMAP.md and the approved direction, list every visual need per page/section in ASSETS.md (purpose, size, aspect, priority).
2. Match each need to a source in priority order (client → commissioned → licensed → generated → agent-made). Ask the human for missing client files in **one** message listing exactly what, why and in what format.
3. If generation is in the plan, check the tools (`higgsfield version` and `higgsfield account status`, or the Higgsfield connector). If they aren't set up, tell the human the setup steps from `docs/ASSETS-AND-IMAGERY.md` and continue with other sources. Never install or log in for them.
4. Before a generation batch: list the images, the approximate credit cost, and the reference images (owned by the client). Get a yes.
5. Generate, review against the reference board and the comp, and regenerate or reject. Log every kept and rejected asset with tool, model and prompt summary.
6. Show the human generated product images and the hero image. Record who approved them.
7. Prepare the files for the web (formats, sizes, alt text) and put them in `public/`.

## Exit gate
- Every need in ASSETS.md is `in use`, `needed from human` (with a fallback in place) or `dropped` (with a reason).
- No generated people presented as real, no generated proof, no unlicensed files.
- Fonts' licences recorded.
