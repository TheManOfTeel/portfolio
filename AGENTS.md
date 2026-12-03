# Repository Guidance

## Implementation

- Make focused changes and follow the existing Angular patterns. Components are standalone, with templates and styles kept in their corresponding component files.
- Reuse Angular Material, existing services, signals, and theme variables before introducing new dependencies or abstractions.
- Follow `.editorconfig` for indentation and TypeScript quotes. Preserve the established Inconsolata typography, theme palette, and responsive layout.
- Keep About and Projects accordions aligned to the shared container width and gutters. Preserve complete project descriptions.
- Keep image controls accessible with descriptive alt text and labels. The image viewer should remain centered and usable on phones in both portrait and landscape; do not force it full-screen in landscape.
- Do not add contact forms, email links, or contact buttons unless explicitly requested.
- Preserve existing deferred loading and bundle budgets when changing page or component loading.

## Comments

- Use concise JSDoc blocks for application methods whose behavior or contract benefits from documentation. Include `@param` and `@returns` where applicable.
- Constructors, trivial accessors, and test callbacks do not need documentation.
- Add other comments only to explain non-obvious intent, constraints, or workarounds. Do not narrate self-explanatory code or test steps.
- Keep comments concise, sentence case, and consistent in voice.

## Tests and Validation

- Add focused tests for changed behavior. Use Jest for component, service, and model logic; use Cypress for browser behavior, accessibility, and responsive layout.
- For viewport or layout changes, verify the affected device sizes and orientations rather than relying only on unit tests.
- Run the smallest relevant test suite, then `npm run build` for application changes. `npm run e2e` starts the app and runs the end-to-end suite; `npm run cypress:run:component` runs component tests.
- Do not edit generated output under `dist/`, `coverage/`, or `test-results/`.
