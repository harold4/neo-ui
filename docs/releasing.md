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
pwsh scripts/release.ps1
```

Ugyanezt indítja a DevDash *Release* gombja. A script megkérdezi az emelés mértékét, majd emeli és commitolja a verziót,
pusholja a `main`-t, megvárja a CI-t, létrehozza a GitHub release-t, megvárja a Publish workflow-t, és ellenőrzi, hogy a
verzió megjelent-e az npm-en.

| Kapcsoló                      | Mit csinál                                           |
|-------------------------------|------------------------------------------------------|
| `-Bump <patch\|minor\|major>` | az emelés mértéke, kérdés nélkül                     |
| `-Package <mappa>`            | a `packages/` melyik csomagja (alapérték: `react-ui`) |
| `-Yes`                        | nem kér megerősítést (`-Bump` kell mellé)            |
| `-DryRun`                     | csak ellenőriz és kiírja a tervet (`-Bump` kell mellé) |

- Tiszta munkafa és a `main` branch kell hozzá, valamint bejelentkezett `gh`.
- Hiba után indítsd újra: ha a `package.json` verziója még nincs az npm-en, azt a kiadást folytatja, új verzió nélkül.
- A CI kétszer fut a kiadási commitra: a push miatt, és a Publish workflow részeként. Az utóbbi leáll, ha a tag és a
  csomag verziója eltér.

## Demóoldal

Sikeres npm-kiadás után a `.github/workflows/pages.yml` kiteszi a Storybookot a <https://harold4.github.io/neo-ui/>
címre. Kiadás nélkül, a `main` állapotával: `gh workflow run pages.yml`.
