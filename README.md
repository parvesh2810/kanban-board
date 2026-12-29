# Dayboard

A React Kanban board packaged as a Liferay custom element. Run `npm ci` to install dependencies and `npm run dev` for the standalone development page.

## Project layout

```text
src/
  main.ts                      Browser entry point
  app/store.ts                  Redux setup and browser persistence
  integrations/liferay/
    registerWidget.ts           Shared shadow-root and React lifecycle adapter
    registerBoard.tsx           Registers hello-cx
    registerTodo.tsx            Registers todo-cx
  features/todo/                To-do screen, styles and Redux slice
  features/kanban/
    KanbanBoard.tsx             Board screen, filters and editing workflow
    components/
      BoardToolbar.tsx          View switching, search and priority filters
      BoardEditor.tsx           Task and column forms
      TaskCard.tsx              Draggable task preview
    model/
      boardSlice.ts             Initial board and Redux transitions
      task.ts                   Task defaults and priority options
  design-system/
    tokens.css                  Semantic colors with Atlas-compatible defaults
    workspace.css               Board layouts and responsive styles
liferay/
  hello-cx/                     Kanban YAML and runtime JSON descriptors
  todo-cx/                      To-do YAML and runtime JSON descriptors
  WEB-INF/liferay-plugin-package.properties
public/                         Static files copied by Vite
index.html / todo.html          Standalone widget hosts
vite.config.ts                  Build paths and asset naming
eslint.config.js                Lint rules
package.json                    Dependencies and build commands
package-lock.json               Locked dependency versions
vite-build/ / vite-build-todo/  Independent frontend outputs
dist/                           Generated Liferay archive
```

## UI and state

Write React components as functions and use hooks for state and effects. The Liferay registration module contains the native HTMLElement adapter that mounts the React tree.

Use Atlas form controls, labels and cards and Clay React buttons. Load Atlas inside the custom element's shadow root. Add reusable visual decisions to the design tokens and keep board layout rules in the workspace stylesheet.

Board components dispatch actions from the Kanban slice. The store saves the board in local storage scoped by company, site and user. The standalone page uses a local scope.

## Build and deployment

Run `npm run typecheck` for strict TypeScript checking. The production build also runs this check. Run `npm run lint` to check source code. Run `npm run package` to build the frontend and create `dist/hello-cx.zip`. Run `npm run deploy` to build and deploy to the local Liferay container named `jovial_shirley`. The packaging script uses the JSON descriptor directly. Keep its settings aligned with the YAML definition.

## Multiple widgets in this repository

Kanban remains the root Vite project (`hello-cx`). To-do builds from the root `todo.html` entry using Vite mode `todo`. They share the root lockfile, TypeScript tooling, Clay Atlas and shadow-root adapter. To-do stores personal items locally per browser, company, site and user.

| Command | Result |
| --- | --- |
| `npm run dev:todo` | Standalone To-do development page |
| `npm run package` | Build `dist/hello-cx.zip` |
| `npm run package:todo` | Build `dist/todo-cx.zip` |
| `npm run package:all` | Build both archives |
| `npm run deploy` / `npm run deploy:todo` | Install the corresponding archive into local Liferay |

To add another widget:

1. Create a standalone HTML entry in the repository root. Put the React UI and Redux slice under `src/features/<feature>/`. Wire them up in a registration module under `src/integrations/liferay/`, which calls `registerWidget` with a unique custom-element tag.
2. Give the project its own YAML definition and matching runtime JSON descriptor under `liferay/<widget-id>/`. Use a unique extension ID, project ID, web context path and element tag. The display name is what editors see in the widget picker.
3. Configure its Vite input and output directory, then add build and package scripts following the To-do scripts in `package.json`. The shared packager combines that project's static output, its runtime descriptor and the common plugin metadata into one ZIP.
4. Deploy the ZIP to `/opt/liferay/osgi/client-extensions/`. For an image-based release, include each desired ZIP there. In the page editor, add the widget by display name from Client Extensions, then publish the page.
