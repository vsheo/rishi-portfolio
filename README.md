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

All project data lives in `src/lib/data/projects.json`; the site reads only that file.

Projects with a `github` field (`owner/name`) can be filled from GitHub:

- **From GitHub:** `repo` (repo URL), `live` (the repo's website), `tags` (the repo's topics), `title` (from the repo name, only when missing) and `description` (from the README or the repo description, only when it is empty or a placeholder starting with `[`).
- **By hand:** `context`, `badge`, `screenshot`, and which projects are featured. A description you rewrote yourself is never overwritten unless you pass `--force-description`.

To add a project, add an entry with only an `id` and the repo, then run the sync:

```json
{ "id": "squad-page", "github": "vsheo/squad-page" }
```

```sh
npm run sync:projects                          # fetch and write projects.json
npm run sync:projects -- --dry-run             # fetch and report, without writing
npm run sync:projects -- --force-description   # also replace descriptions written by hand
npm run sync:projects -- --list vsheo          # list repos that no project links to yet
```

The report shows where each description came from and what is still missing per project. Review the changes with `git diff` before committing.

A GitHub token is optional. Without one, the public API allows 60 calls per hour (two per project). For more, copy `.env.example` to `.env` and set `GITHUB_TOKEN` to a fine-grained token with read-only access to public repositories.
