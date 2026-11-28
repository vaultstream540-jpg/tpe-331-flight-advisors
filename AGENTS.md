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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep aircraft photographs in the shared image library as CDN pointers; alias legacy content keys to verified aircraft photos so stored page settings cannot revive generic bundled imagery. User-supplied photos take priority; track attribution with any third-party photos used.
- Calendar availability and invitations run in server functions; database reservations serialize overlapping bookings and stable event IDs prevent duplicate invitations after uncertain outcomes.
- Enquiries are saved before a single server-side AI assessment; AI extracts evidence, deterministic rules compute call flags, and a persistent pause guard prevents automated retries after credit or policy failures.
- The visitor Q&A helper streams from a public server route grounded only in live site content plus published page facts; threads live in browser storage and every answer ends with enquiry/booking buttons, so no visitor data is stored server-side.
- Keep content-page canonical and social metadata in the shared pageHead helper with leaf paths and matching cover images; this prevents conflicting page identities while preserving future domain changes.
- Keep owner-authored legal notices on separate content routes with a shared document layout and legal-link list so footer navigation and notices stay consistent; describe active data flows without inventing compliance, commercial or retention promises.
- Keep homepage advisory navigation in a browser-enhanced scroll-snap wrapper around the live category cards; derive controls from those cards so mobile browsing and desktop grids stay in sync without duplicating content.
- Keep the shared Q&A launcher fixed with safe-area spacing, an icon-only mobile touch target and a labeled desktop control so visitors can reach questions without scrolling; omit it on Q&A and private admin pages.
- Open the shared Q&A chat in a nonmodal desktop dialog and modal mobile drawer using the same chat and browser thread storage; this preserves the underlying page and accessible exit/focus behavior without duplicating AI logic.
