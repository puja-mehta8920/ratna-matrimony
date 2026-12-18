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

## shadiwebsite frontend architecture

- Keep all current accounts, payments, messages and matching as explicitly labelled frontend demos because the user requires backend work to wait for frontend review.
- Centralize illustrative profiles, prices and asset imports in `src/lib/data.ts` so sample content is editable in one place.
- Keep demo session state in `src/lib/demo-context.tsx`; read and write browser storage only in effects to preserve SSR hydration.
- Enforce the two-unique-profile demo rule through the pure helpers in `src/lib/profile-access.ts` and keep their unit tests beside `src/test/`.
- Use the pathless `_dashboard` route for member screens so the public header and footer remain outside the dashboard shell.
- Keep match filters and checkout method/plan selection in validated URL search params so navigation and reloads preserve them.
- Use the generated asset pointers in `src/assets/` for demo photography; do not replace them with external stock-image URLs or expose identity documents.
