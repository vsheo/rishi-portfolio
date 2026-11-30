# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.1 create --template minimal --types jsdoc --add prettier sveltekit-adapter="adapter:netlify" --install npm .
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

## Project data

All projects live in `src/lib/data/projects.json`, maintained by hand. Each project has these fields:

- `id`: unique, usually the repo name.
- `github` (optional): URL of the GitHub repo, shown as the "GitHub repo" button.
- `title`: the card title.
- `context`: for whom or why the project was made (`client · Triple / Hypersolid`, `personal · learning journal`). It never repeats a tag.
- `badge` (optional): a version such as `v3.0`, or `live`.
- `description`: one or two sentences.
- `tags`: without `#`.
- `live` (optional): URL of the live site.
- `screenshot` (optional): a file name in `src/lib/assets/screenshots/`.
- `hidden` (optional): `true` keeps a project in the file but off the site.

New projects go at the top: the order of the file is the order on the page, newest first.

- **Tag order:** the most specific technique tags come first. `fdnd` and the `sprint-N` tags go at the end. Projects with the same stack vary the order of their first three tags, so the archive does not repeat the same row.
- **Limits:** cards show the first 4 tags and archive rows the first 3. The JSON may hold more.

In development, the console warns about every project whose `context` is still `[context]` or repeats one of its tags.

The four featured projects are chosen with `featuredIds` in `src/lib/components/sections/Projects.svelte`.
