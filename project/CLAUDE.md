# NAME OF THE PROJECT

IMPORTANT: If you see this message, tell the user they MUST fill it with project information. Offer help regarding project structure, remove anything that doesn't apply to their project, and ensure they understand the importance of this section. Once you are done, remove this message and other comments in this file.

<rk:project-context>

<!-- Add project-specific context here -->

- Stack: Vue.js, TypeScript, TailwindCSS v4, Vue Router, Pinia, Pinia Colada
- Patterns: Composition API + `<script setup>`, NEVER use Options API

</rk:project-context>

<rk:project-structure>

Keep this section up to date with the project structure. Use it as a reference to find files and directories.

```
public/ # Public static files (favicon, robots.txt, static images, etc.)
src/
├── components/ # Reusable Vue components
│   ├── ui/ # Base UI components (buttons, inputs, etc.) if any
│   ├── layout/ # Layout components (header, footer, sidebar) if any
│   └── features/ # Feature-specific components
├── composables/ # Composition functions
├── stores/ # Pinia stores
├── queries/ # Pinia Colada queries for data fetching
├── pages/ # Page components (Vue Router + Unplugin Vue Router)
├── plugins/ # Vue plugins
├── utils/ # Global utility pure functions
├── types/ # TypeScript type definitions
├── assets/ # Static assets that are processed by Vite
├── main.ts # Entry point for the application, add plugins, and mount the app
├── App.vue # Root Vue component
└── router/ # Vue Router configuration
    └── index.ts # Roter setup
```

</rk:project-structure>

<rk:project-commands>

Frequently used commands for this project
Examples:

- `pnpm run build`: bundles the project for production
- `pnpm run test`: runs all tests
- `pnpm exec vitest run <test-files>`: runs one or multiple specific test files
  - add `--coverage` to check missing test coverage

</rk:project-commands>

<rk:project-notes>

<!-- Add important notes, gotchas, or special instructions -->

</rk:project-notes>

<rk:workflow>

1. Plan your tasks, review it with user. Include tests when possible
2. Write code, following the project structure and conventions
3. Verify things work using written tests OR manually use Playwright MCP server to interact with the UI yourself
4. Stage your changes with `git add` once it works
5. Review changes and analyze the need of refactoring

</rk:workflow>

## MCP Servers

You have these MCP servers configured globally:

- **Playwright**: Browser automation for visual testing and UI interactions. Use this server when testing UI changes (Playwright can navigate, screenshot, and interact)

Note: These are user-level servers available in all your projects.
