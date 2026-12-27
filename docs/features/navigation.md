# Navigation

**Jira:** [PB-6](https://hr26times.atlassian.net/browse/PB-6)

Every page, including "page not found", has the same header and footer.

## How it works

- The root layout adds the header, the `<main>` element and the footer. A page supplies only its content, starting with one `<h1>`.
- The header shows the site name, which links to Home, and the menu: Articles, About and Contact. On narrow screens the menu wraps onto a second line.
- Contact is a plain `#contact` link to the footer, so it stays on the current page.
- An unknown address returns a 404 status and a page with a link to Home.
- A page sets its own title, and the layout adds the site name after it. Home uses the site name alone.
- The header and footer are Server Components, and the links work without JavaScript.

## Change the site name or menu

Edit `profile-builder-app/lib/site.ts`. The header, footer, Home heading and page titles read the site name from there.

## Key files

All in `profile-builder-app/`. The backend is not involved.

| File | Purpose |
| --- | --- |
| `lib/site.ts` | Site name and menu links |
| `components/SiteHeader.tsx`, `components/SiteFooter.tsx` | Header and footer |
| `app/layout.tsx` | Shared layout and title template |
| `app/globals.css` | Colors, page width, link and focus styles |
| `app/not-found.tsx` | "Page not found" page |
| `e2e/navigation.spec.ts` | Browser tests |

## Known limits

- Home, About and Articles are placeholders until their own stories are built.
- The footer has a Contact heading but no contact links. Email and LinkedIn are planned in story 4.1.
- On a short page the footer is already visible, so selecting Contact does not visibly move the page.
- The menu does not highlight the current page.
