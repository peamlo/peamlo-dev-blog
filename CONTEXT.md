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
An Astro layout in `src/layouts/` that wraps a whole page in the page shell. `Base` is the only one; it imports the ceefax-ui stylesheet once.
_Avoid_: template, shell (the page shell is the ceefax-ui structure the layout renders)

**Post**:
One entry of the `posts` content collection — a Markdown file in `src/content/posts/` with a title, description and date. Its id (the file name) is its URL slug.
_Avoid_: article, entry, blog item

**Post card**:
The molecule that previews a post in a list: title linking to the post, date, description.
_Avoid_: teaser, excerpt card

**Site nav**:
The molecule in the page header: links to the top-level pages, with the current one marked by `aria-current="page"` (the selected caret).
_Avoid_: menu, navbar, header links

**App**:
A small content-based tool or page that lives as a route under `src/pages/apps/`, sharing the blog's collections and adapters. Extracted to its own repo only once it outgrows the blog.
_Avoid_: project, sub-site, micro-frontend
