# peamlo-dev-blog

Pedro's blog and portfolio: an Astro site whose whole look comes from `@peamlo/ceefax-ui`. This is the glossary — the shared vocabulary for the project. It defines terms; it is not a spec and holds no implementation detail. Terms owned by ceefax-ui (semantic class, presentational variant, fastext, page shell, screen frame, layout primitive, accessible theme…) keep the meaning given in [its glossary](https://github.com/peamlo/ceefax-ui/blob/main/CONTEXT.md).

## Language

**Adapter**:
An Astro component in `src/components/cf/` that renders exactly one ceefax-ui semantic class on its native element, translating props into `class`, `data-*` and native/ARIA attributes. Holds no logic or styling of its own. The only place `cf-*` is written.
_Avoid_: wrapper, UI component, primitive (that word belongs to ceefax-ui's layout primitives)

**Molecule**:
A site-specific component in `src/components/molecules/` composed from adapters (e.g. Post card, Site nav). Never writes `cf-*` directly.
_Avoid_: widget, section, organism

**Layout**:
An Astro layout in `src/layouts/` that wraps a whole page in the page shell. `Base` is the only one; it imports the ceefax-ui stylesheet once. It turns on the screen frame, on its denser 80-cell grid, so the header row, body and footer share one grid; nothing may wrap the slots' content, or it leaves the grid.
_Avoid_: template, shell (the page shell is the ceefax-ui structure the layout renders)

**Post**:
One entry of the `posts` content collection — a Markdown file in `src/content/posts/` with a title, description and date. Its id (the file name) is its URL slug.
_Avoid_: article, entry, blog item

**Post card**:
The molecule that previews a post in a list: title linking to the post, date, description.
_Avoid_: teaser, excerpt card

**Site nav**:
The molecule in the sidebar rail of the home page (only there): a vertical list of the top-level pages (Home, About) and every post, each with its page number, the current one marked by `aria-current="page"` (the selected caret). A search field above the posts filters them by title as you type (shown only with JS). The fastext bar is the remote-control shortcut to the same top-level pages; the site nav is the index.
_Avoid_: menu, navbar, header links

**Mosaic art**:
A picture drawn as pixel rows in `src/art.ts` (one colour letter per pixel) and turned into ceefax-ui mosaic characters at build time by `src/mosaic.ts`, two pixels across and three down per cell, one colour per cell. The PEAMLO logo on the home page and the teletext set on the About page.
_Avoid_: image, sprite, canvas, icon

**Page number**:
The teletext number a page is known by: Home is 100, About 199, posts from 201 numbered oldest first (`src/posts.ts`). Shown in the header row and beside each site nav link; never in a page's heading.
_Avoid_: page id, index, slug

**App**:
A small content-based tool or page that lives as a route under `src/pages/apps/`, sharing the blog's collections and adapters. Extracted to its own repo only once it outgrows the blog.
_Avoid_: project, sub-site, micro-frontend
