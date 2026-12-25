# Kiadás

A `.github/workflows/publish.yml` publikál az npm-re, amikor megjelenik egy GitHub release. Trusted publishinget (OIDC)
használ, ezért nincs npm token.

A `packages/` minden mappája külön npm-csomag, saját verzióval. Hogy melyik jelenik meg, azt a release tagje mondja
meg: `<mappa>-v<verzió>`, például `react-ui-v0.1.1`.

## Csomagonként egyszer

Az npm csak már létező csomaghoz fogad el megbízható workflow-t, ezért az első verziót kézzel kell publikálni, a repó
gyökeréből:

```sh
npm login
npm publish -w @harold4/react-ui --access public
npm trust github @harold4/react-ui --repository harold4/neo-ui --file publish.yml --allow-publish
```

- Az `npm trust` parancshoz npm 11.21 vagy újabb, interaktív terminál és kétlépcsős azonosítás kell.
- A beállítás lejár, ha két napon belül nincs sikeres kiadás.
- Az első sikeres automatikus kiadás után az npmjs.com-on a *Publishing access* alatt tiltsd le a tokeneket.

## Minden kiadásnál

```sh
npm version <patch|minor|major> -w @harold4/react-ui
git commit -am "chore: release react-ui <verzió>"
git push
gh release create react-ui-v<verzió> --target main --generate-notes
```

Workspace-ben az `npm version` nem commitol és nem taggel; a taget a `gh release create` hozza létre. A workflow előbb a
teljes CI-t futtatja, és leáll, ha a tag és a csomag verziója eltér.
