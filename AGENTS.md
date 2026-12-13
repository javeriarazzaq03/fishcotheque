<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All restaurant content (menu, hours, contact, ratings, links, model list) lives in src/data/site.ts; components read from it. Why: owner edits one file.
- 3D scenes live in src/components/three and mount only through SceneMount (lazy, paused off screen, image fallback for no WebGL / reduced motion). Why: performance and mobile.
- Photo placeholders render until a model's `available` flag in site.ts is true, then the Draco .glb in /public/models loads. Why: no plain primitives as stand-ins.
- Routing uses TanStack Router (the stack's fixed router), not React Router.
- Three.js scene backgrounds and tray frames derive colours from global CSS tokens via useThemeColor; converting OKLCH through canvas keeps 3D and page theming consistent.
- Keep photo sources and sample flags in site.ts; only label illustrative dish photos as samples. Why: real restaurant uploads and remaining concept images must not be confused.
- Size the shop-front photo from the live Three.js viewport with aspect-preserving cover, and keep its neon caption outside the image. Why: resizing must not leave blank canvas space or obscure the real signage.
- Apply maritime wallpaper masks only to a decorative pseudo-element, never to content containers. Why: headings, links and loading status must remain fully visible above the pattern.
