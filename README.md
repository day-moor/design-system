# Daymoor design system

Shared React components, design tokens and lint rules for Daymoor Track, the partner portal and the
marketing sites. Browse every component in Storybook: https://design.daymoor.dev

| Package | What it is | Version |
|---|---|---|
| `@daymoor/ui-kit` | React components (buttons, forms, shipment status, tables) | 3.4.0 |
| `@daymoor/tokens` | Colours, type, spacing and radii as JSON and CSS variables | 2.1.0 |
| `@daymoor/eslint-config` | Shared ESLint rules for our TypeScript projects | 1.6.2 |

## Installing

The packages are published to our internal registry, not to the public npm registry. Point the
`@daymoor` scope at it once per machine (VPN required):

```sh
npm config set @daymoor:registry https://npm.int.daymoor.dev/
npm login --registry https://npm.int.daymoor.dev/ --scope=@daymoor
npm install @daymoor/ui-kit @daymoor/tokens
```

CI reads the registry token from `NPM_TOKEN` (see `.npmrc`); never commit one.

## Developing

```sh
npm ci
npm run storybook     # http://localhost:6006
npm run build         # builds every package into packages/*/dist
```

Storybook is rebuilt and uploaded to https://design.daymoor.dev by the release workflow.

## Releasing

Releases are manual: run the **release** workflow from the Actions tab with the package to publish.
Versions follow semver; breaking changes in `@daymoor/ui-kit` need a note in `CHANGELOG.md`.

## Owners

Platform team (Noah Clarke, Rosa Lindqvist). Questions in Slack #design-system.
