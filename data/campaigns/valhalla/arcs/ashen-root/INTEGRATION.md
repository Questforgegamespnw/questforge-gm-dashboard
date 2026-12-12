# Integration — Valhalla campaign registry

The current `data/campaigns/valhalla/index.js` registry includes only `valhallaIntermissionArc` and `emberRootArc`. This Ashroot zip contains a self-contained arc index but **does not patch your live registry**. Add:

```js
import { ashrootArc } from "./arcs/ashen-root/index.js";
```

Then insert into `arcRegistry`:

```js
[ashrootArc.config.id]: ashrootArc,
```

Existing arc switching builds a package-scoped inspection loadout when current loadout targets a different arc, so no new current_loadout.js is necessary just to inspect the package. To activate for live table default, update your current loadout's arc ID to `arc_ashroot` and select scene IDs as desired. Keep other arcs untouched. **Check and adjust any loadout specifically targeting Ashroot** because the old placeholder config used `arc_ashen_root`.

For the Mead Hall brawl, keep edits in `valhalla-intermission` rather than duplicating those cards here.
