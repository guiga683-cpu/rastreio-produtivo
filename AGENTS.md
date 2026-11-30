<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Password recovery uses standalone public routes, shared authentication card and Zod validation helpers; this keeps recovery outside approval gates without changing equipment data.
- Dashboard shipment windows share one section-pair component and filter the existing data client-side; this preserves table actions and avoids duplicated presentation logic.
