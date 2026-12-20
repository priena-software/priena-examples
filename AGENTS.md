# Priena examples

Public examples of [Priena](https://priena.io), a spreadsheet engine for web apps. Each folder in `apps/` is an app of its own that installs Priena from npm.

## Rules for a folder in `apps/`

- It has a `README.md` for a developer: what the example shows, how to run it and how to add the same to an app.
- It has an `AGENTS.md` for a coding agent: where to look up the API, how to add Priena to an app and the mistakes to avoid. A new example is not finished without it.
- It imports nothing from another folder, so a developer can copy it alone.
- It names one exact version of every Priena package, the same in all folders.
- It has a row in the tables of the root [`README.md`](README.md).
- The folder is `apps/<name>` and the package is `priena-example-<name>`.

An example of one case uses the fewest options that show the case.

## Check a change

You run `npm ci` and then `npm run build` in the folder. For `apps/headless`, which has no build, you run `npm start`. For an app with a grid, you also open the page, edit a cell and undo the edit.
