# Dayboard

A React Kanban board packaged as a Liferay custom element. Run `npm ci` to install dependencies and `npm run dev` for the standalone development page.

## Project layout

```text
src/
  main.ts                      Browser entry point
  app/store.ts                  Redux setup and browser persistence
  integrations/liferay/
    registerBoard.tsx           Custom element, shadow root and React lifecycle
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
  client-extension.yaml         Extension definition
  hello-cx.client-extension-config.json
  WEB-INF/liferay-plugin-package.properties
public/                         Static files copied by Vite
index.html                      Standalone custom-element host
vite.config.ts                  Build paths and asset naming
eslint.config.js                Lint rules
package.json                    Dependencies and build commands
package-lock.json               Locked dependency versions
vite-build/                     Generated frontend assets
dist/                           Generated Liferay archive
```

## UI and state

Write React components as functions and use hooks for state and effects. The Liferay registration module contains the native HTMLElement adapter that mounts the React tree.

Use Atlas form controls, labels and cards and Clay React buttons. Load Atlas inside the custom element's shadow root. Add reusable visual decisions to the design tokens and keep board layout rules in the workspace stylesheet.

Board components dispatch actions from the Kanban slice. The store saves the board in local storage scoped by company, site and user. The standalone page uses a local scope.

## Build and deployment

Run `npm run typecheck` for strict TypeScript checking. The production build also runs this check. Run `npm run lint` to check source code. Run `npm run package` to build the frontend and create `dist/hello-cx.zip`. Run `npm run deploy` to build and deploy to the local Liferay container named `jovial_shirley`. The packaging script uses the JSON descriptor directly. Keep its settings aligned with the YAML definition.
