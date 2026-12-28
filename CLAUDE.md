# Jaden.log

Every post has two editions with the same id: Korean `src/content/posts/<id>.mdx` and English `src/content/posts/en/<id>.mdx`, served at `/en/<id>`. UI strings live in one dictionary, `src/lib/i18n.ts`.

## English edition

When you write or migrate a post, write its English edition in the same change.

- Rewrite the same content as native English prose.
- Frontmatter: `category` and `subcategory` stay in Korean (they are taxonomy keys); `tags` go in English.
- Each SVG figure gets a separate copy with English text. On a 390px-wide screen, every label fits inside its box.
- In-post links point to the same language (`/3` → `/en/3`), and only to posts that have an English edition.
- Both editions share one layout: same reading width, same components. Never add a language-only width or layout rule (type size for Latin text in `prose.css` is the one exception).
- `astro build` fails when the two editions' skeletons differ (h2/h3, code, tables, component order, `Figure` cover/wide, `Quiz` ids and variant shapes, category and dates — `pairCheck` in `astro.config.mjs`). Fix the edition you forgot, not the check.

## Series

Register a series only in `src/lib/series.ts`. The post page renders the series list (under the table of contents on wide screens, below the post otherwise), so post bodies carry no series list. A part with no `id` is a planned part: it stays off the page until written. When you write that part, fill in its `id` instead of adding a new part.

## Layers

When a Kubernetes post rests on a basics post (Linux, networking, storage, CS), register the link only in `src/lib/layers.ts` (`DOWN`: upper post id → basics post ids). The post page draws "Built on" for the upper post and the reverse "Used in" for the basics post, so neither body needs a hand-written list. Link only to posts that already exist; write the basics post first.

## Cover

The cover is the body block (code, output, or `<Figure>`) shown in the macOS window on the home hero and post cards. Selection logic: `src/lib/cover.ts`.

Before committing a new or migrated post, pin a cover for each edition (`<id>` and `en/<id>`):

1. List candidates: `npm run cover -- <id>`.
2. When one block clearly shows the post's core, pin it: `npm run cover -- <id> <n>`.
   - Strong covers: a code block plus the output right after it (shown together as a back window), or a figure that draws the post's claim.
   - Small home cards show only the front window of a pair. If the front is a one-line command, the card looks empty: merge the command into the output window as its first line (`$ cmd`) and pin that window.
3. When two or more candidates are comparably good, show them with AskUserQuestion (number · kind · name · first line) and pin the one the user picks.

Done when every post in the commit shows `★ 지정한 표지` in the list, or prints `표지 후보가 없습니다`.

## Blog skills

The writing rules and checks live in local skills, not in this repo: `blog-post` (the entry point: new post, retrofit, or single fix; rules, shared scripts, checks), `blog-figures` (figures: what to draw, how to draw, figure checks), and `blog-quiz` (quizzes). `.claude/skills/<name>` links to a separate private skills repo, and `.agents/skills/` links on to those. `.claude/skills/README.md` (that repo's README) lists each skill's scope and its scripts, and keeps the improvement log. Commit skill changes in the skills repo (follow the symlink), never in this repo.

A skill holds only what helps an agent reach the goal: the goal itself, the shape of the result the user wants, and the few boundaries that must hold. How to get there is the agent's call (2026-12-28, user: spelling out every small thing lowers the agent's ability).

When a problem or a user request comes up while writing, fix the post first. Then change a skill only when one of these fits:

- **Rule**: the user set or changed a goal, a result shape, or a boundary. Write it as one short line in the one skill file that owns the topic. A mistake that an existing principle already covers adds nothing to the skill.
- **Check/tool**: a script can detect or produce it, such as overlaps, ratios, missing quiz anchors, or contact sheets. Extend an existing script or add one, and call it from the skill's check step. Prove the check catches the original failure (rebuild the broken case) and doesn't flag existing posts.
- **Automation**: something that must happen every time without being asked, such as a hook or a bundled command. Ask the user before adding it, and list candidates in the README until then.

When a new rule would change posts that are already published, ask the user which posts to retrofit and in what order before touching them (2026-11-25: /36 first, then /35 → /34 → /30 → /31, one commit per post). Prefer a check over a rule when a script can catch the problem. Add each skill change to the top of the README improvement log (date · problem · type · where it went), then commit in the skills repo. Cases and dates belong in that log, not in the skill files.

## Deploy

Pushing to `main` is the deploy. Cloudflare Workers Builds watches the repo, runs `npm run build`, then `wrangler deploy` (build settings live in the Cloudflare dashboard, not in this repo). Push only when the user asks to deploy.

1. Commit on `main`. `npm run build` passes locally first.
2. `git push origin main`.
3. Wait for the commit's check `Workers Builds: jaden-log` to finish: `gh api repos/jojaden/jaden-log/commits/<sha>/check-runs --jq '.check_runs[] | .status + "/" + .conclusion'`.
4. Request the changed pages on https://jaden-log.jhg7856.workers.dev with `curl`.

Done when the check is `completed/success` and every changed URL answers 200 (or the 301 you meant).

- **Work on `main` directly.** Branches and PRs run a different final command (`wrangler preview`), and that build fails for this Worker even when the same commit deploys fine from `main` (PR #1, 2026-12-17; likely the `VIEWS` Durable Object with no `previews` block in `wrangler.jsonc`). A red check on a branch is no sign the code is broken. When the user hands you a PR, fast-forward `main` to it and push (`git merge --ff-only`).
- **Renamed or removed URLs** get a 301 in `public/_redirects` in the same commit. The site is registered with search engines on its `workers.dev` address.
- **Build logs** are only in the dashboard: the local wrangler token gets 403 from the Builds API. When a build fails, reproduce it in a clean clone (`npm ci && npm run build`) and ask the user to paste the log's last lines.
- **Deploy only through the push.** The local wrangler token can write to the production Worker, so `wrangler deploy`, `versions upload`, and `preview` would change the live site. Use `--dry-run` to check a config.
