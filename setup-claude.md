# Setup for Claude Code

This file is for Claude Code. The user has installed Claude Code, Node.js and Bun, unzipped this project and asked you to follow this file.

Goal: this project running on Netlify, with the smoke test passing.

Carry out steps 1–7 in order, in this folder. Every step is safe to repeat.

## Rules

These rules apply only while you carry out this setup. They are not rules for working on the project afterwards.

- Run only the commands listed here. Ask the user before running anything else.
- Never use `sudo`, administrator rights or global installs (`bun add -g`, `npm install -g`).
- The only file you may change is `playwright.config.js`, in step 5. Don't change application code, tests or package files to make a step pass.
- Don't run `bunx netlify login` yourself. It needs an interactive terminal, so the user runs it in their own window (step 3).
- Don't create anonymous deployments (`--allow-anonymous`).
- Don't build on Netlify (`--remote`): it uses the account's build minutes. The site is built on this computer.
- If a step fails and the fix isn't described here, stop. Show the user the failing command and the key lines of the error, so they can get help.

## Step 1: Check Node.js and Bun

Run: `node --version`

Expected: version 22.13 or later.

If it fails or the version is older: ask the user to install the LTS version of Node.js from [nodejs.org](https://nodejs.org), then open a new terminal window and start Claude Code again in this folder.

Run: `bun --version`

Expected: version 1.5.0 or later.

If it fails or the version is older: ask the user to install Bun from [bun.com](https://bun.com/docs/installation) (on a Mac with Homebrew: `brew install oven-sh/bun/bun`), then open a new terminal window and start Claude Code again in this folder.

## Step 2: Install the project

Run: `bun install`

This installs the project's dependencies, including Netlify's command-line tool, and downloads the browser Playwright uses. It can take a few minutes.

Expected: finishes without errors.

## Step 3: Check the Netlify sign-in

Run: `bunx netlify status`

Expected: the user's Netlify account. A message that the folder isn't linked to a project yet is fine.

If it prints "Not logged in": ask the user to sign in. Tell them to:

1. open a second terminal window,
2. go to this folder with `cd`, using its full path, which you give them,
3. run `bunx netlify login` and finish the sign-in in their browser,
4. tell you when they're done.

Wait until they confirm. Then run this step again.

## Step 4: Deploy

If this folder isn't linked to a Netlify project yet (there is no `.netlify/state.json`), ask the user for a project name. It becomes part of the address and must be unique on Netlify. Then run, with their name:

`bun run deploy --site-name <name>`

If the command asks for a team, ask the user which one and add `--team <team slug>`.

If the folder is already linked, run: `bun run deploy`

If the first deploy fails with `MissingBlobsEnvironmentError`: the project was created and linked, but the build started without its ID. Run `bun run deploy` once more, without `--site-name`.

This builds the site on this computer and publishes it to Netlify. It can take a few minutes.

Expected: the deploy finishes and prints the production address, like `https://<name>.netlify.app`. If the name was taken, Netlify adds a suffix to it, so use the address exactly as printed on the **Production URL** line. Don't use the unique deploy address, which has an ID before the name: it always shows that one deploy.

## Step 5: Point the tests at the site

In `playwright.config.js`, set `baseURL` to the production address from step 4. Change nothing else.

## Step 6: Run the smoke test

Run: `bun run test`

Don't use `bun test`: it starts Bun's own test runner instead of Playwright.

Expected: all tests pass.

If a test fails with status 401 or shows a Netlify sign-in or password page: the site is protected. Ask the user to check the project's access settings in the Netlify dashboard, then run this step again.

If a test fails right after the deploy: wait 30 seconds and run this step once more.

## Step 7: Report

Tell the user:

- The site's production address.
- The smoke test result.
- Anything that needed their help, or that failed.
