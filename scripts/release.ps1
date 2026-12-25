#Requires -Version 7
<#
.SYNOPSIS
  Kiad egy csomagot az npm-re: verzióemelés, push, CI, GitHub release, Publish workflow, ellenőrzés.
.DESCRIPTION
  Hiba után újra elindítható: ha a package.json verziója még nincs az npm-en, nem emel újra verziót, hanem azt a
  kiadást folytatja, és az elhasalt workflow-t újraindítja.
.EXAMPLE
  ./scripts/release.ps1
.EXAMPLE
  ./scripts/release.ps1 -Bump minor -Yes
.EXAMPLE
  ./scripts/release.ps1 -Bump patch -DryRun
#>
[CmdletBinding()]
param(
  # A packages/ alatti mappa neve
  [string]$Package = 'react-ui',
  # Ha nincs megadva, a script megkérdezi
  [ValidateSet('patch', 'minor', 'major')][string]$Bump,
  # Nem kér megerősítést
  [switch]$Yes,
  # Csak ellenőriz és kiírja a tervet
  [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [Text.UTF8Encoding]::new()

function Write-Step([string]$Text) { Write-Host "`n==> $Text" -ForegroundColor Cyan }

# npm is called as npm.cmd: npm.ps1 evaluates the command line again in its own scope, where our variables are missing.
# Runs a native command and returns its stdout; throws when it fails
function Invoke-Native([string]$What, [scriptblock]$Command) {
  $global:LASTEXITCODE = 0
  $output = & $Command
  if ($LASTEXITCODE -ne 0) {
    if ($output) { Write-Host ($output -join "`n") }
    throw "$What nem sikerült (kilépési kód: $LASTEXITCODE)."
  }
  $output
}

function Get-PackageVersion {
  (Get-Content -Raw -LiteralPath "packages/$Package/package.json" | ConvertFrom-Json).version
}

function Get-PublishedVersions {
  $json = Invoke-Native 'Az npm lekérdezése' { npm.cmd view $script:name versions --json --prefer-online }
  @($json -join "`n" | ConvertFrom-Json)
}

function Get-WorkflowRun([string]$Workflow, [string]$Trigger, [string]$Sha) {
  $json = Invoke-Native 'A workflow-futások lekérdezése' {
    gh run list --workflow $Workflow --event $Trigger --commit $Sha --limit 1 --json 'databaseId,status,conclusion,attempt,url'
  }
  @($json -join "`n" | ConvertFrom-Json) | Select-Object -First 1
}

# Waits for the run of a commit. A run that had already failed when we got here is started again.
function Wait-WorkflowRun([string]$Workflow, [string]$Trigger, [string]$Sha) {
  $run = $null
  $deadline = (Get-Date).AddMinutes(2)
  while (-not $run) {
    $run = Get-WorkflowRun $Workflow $Trigger $Sha
    if ($run) { break }
    if ((Get-Date) -gt $deadline) { throw "Két perc alatt nem indult el a $Workflow. Nézd meg: gh run list" }
    Start-Sleep -Seconds 4
  }
  Write-Host $run.url

  $minAttempt = $run.attempt
  if ($run.status -eq 'completed' -and $run.conclusion -ne 'success') {
    Write-Host "A korábbi futás eredménye: $($run.conclusion). Újraindítom."
    Invoke-Native 'A workflow újraindítása' { gh run rerun $run.databaseId } | Out-Host
    $minAttempt++
  }

  $failures = 0
  $deadline = (Get-Date).AddMinutes(30)
  while ($run.status -ne 'completed' -or $run.attempt -lt $minAttempt) {
    if ((Get-Date) -gt $deadline) { throw "A $Workflow 30 perc alatt sem fejeződött be: $($run.url)" }
    Start-Sleep -Seconds 8
    try {
      $run = Get-WorkflowRun $Workflow $Trigger $Sha
      if (-not $run) { throw 'A futás nem található.' }
      $failures = 0
    } catch {
      # A short network failure must not end the release
      if (++$failures -ge 5) { throw }
      $run = [pscustomobject]@{ status = 'unknown'; attempt = 0; conclusion = ''; url = '' }
    }
  }
  if ($run.conclusion -ne 'success') { throw "A $Workflow eredménye: $($run.conclusion). Napló: $($run.url)" }
  Write-Host 'Sikeres.' -ForegroundColor Green
}

function Invoke-Release {
  Write-Step 'Ellenőrzés'
  foreach ($tool in 'git', 'npm.cmd', 'gh') {
    if (-not (Get-Command $tool -ErrorAction Ignore)) { throw "Hiányzik: $tool" }
  }
  if (-not (Test-Path "packages/$Package/package.json")) { throw "Nincs ilyen csomag: packages/$Package" }
  $script:name = (Get-Content -Raw "packages/$Package/package.json" | ConvertFrom-Json).name

  Invoke-Native 'A GitHub-bejelentkezés ellenőrzése (gh auth login)' { gh auth status } | Out-Null
  $branch = Invoke-Native 'git branch' { git branch --show-current }
  if ($branch -ne 'main') { throw "Kiadni csak a main branchről lehet, most ez az aktív: $branch" }
  $dirty = Invoke-Native 'git status' { git status --porcelain }
  if ($dirty) { throw "Vannak nem commitolt változások:`n$($dirty -join "`n")" }
  Invoke-Native 'git fetch' { git fetch --tags --quiet origin } | Out-Null
  $behind = [int](Invoke-Native 'git rev-list' { git rev-list --count HEAD..origin/main })
  if ($behind -gt 0) { throw "A main $behind committal le van maradva az origin/main mögött. Előbb: git pull --rebase" }

  $current = Get-PackageVersion
  $resume = $current -notin (Get-PublishedVersions)
  Write-Host "$name, jelenlegi verzió: $current"

  if ($resume) {
    Write-Host "A $current még nincs az npm-en: ezt a kiadást folytatom, verzióemelés nélkül." -ForegroundColor Yellow
  } else {
    $lastTag = "$Package-v$current"
    if (Invoke-Native 'git tag' { git tag --list $lastTag }) {
      $changes = Invoke-Native 'git log' { git log --oneline "$lastTag..HEAD" -- "packages/$Package" }
      if ($changes) { Write-Host "A csomag változásai a $lastTag óta:`n$($changes -join "`n")" }
      else { Write-Host "A csomag nem változott a $lastTag óta." -ForegroundColor Yellow }
    }
    if (-not $Bump) {
      if ($Yes -or $DryRun) { throw 'A -Yes és a -DryRun mellé a -Bump is kell.' }
      $answer = (Read-Host 'Verzióemelés: patch / minor / major (Enter = patch, q = kilépés)').Trim()
      if ($answer -eq 'q') { Write-Host 'Megszakítva, semmi nem változott.'; return }
      $script:Bump = $answer ? $answer : 'patch'
    }
  }

  $unpushed = Invoke-Native 'git log' { git log --oneline origin/main..HEAD }
  if ($unpushed) { Write-Host "Pusholásra vár:`n$($unpushed -join "`n")" }
  $plan = $resume ? "$name $current" : "$name, $Bump emelés a $current verzióról"
  Write-Host "Terv: $plan -> push -> CI -> GitHub release -> npm"
  if ($DryRun) { Write-Host 'Próbafutás: semmi nem változott.'; return }
  if (-not $Yes -and (Read-Host 'Mehet? A kiadott verzió nem vonható vissza (i/n)').Trim() -ne 'i') {
    Write-Host 'Megszakítva, semmi nem változott.'
    return
  }

  if (-not $resume) {
    Write-Step 'Verzióemelés'
    $files = "packages/$Package/package.json", 'package-lock.json'
    try {
      Invoke-Native 'npm version' { npm.cmd version $Bump -w $name --no-git-tag-version } | Out-Host
      $message = "chore: release $Package $(Get-PackageVersion)"
      Invoke-Native 'git commit' { git commit --quiet -m $message -- $files } | Out-Host
    } catch {
      # The tree was clean, so this only drops the version bump
      git restore --staged --worktree -- $files
      throw
    }
  }
  $version = Get-PackageVersion
  $tag = "$Package-v$version"
  $sha = Invoke-Native 'git rev-parse' { git rev-parse HEAD }

  # The tag may be left from an earlier, failed attempt
  $tagExists = [bool](Invoke-Native 'git tag' { git tag --list $tag })
  if ($tagExists) {
    $tagSha = Invoke-Native 'git rev-parse' { git rev-parse "$tag^{commit}" }
    if ($tagSha -ne $sha) {
      throw "A $tag egy korábbi commitra mutat, de a verzió nem jelent meg. Töröld, majd indítsd újra a scriptet:`n" +
        "gh release delete $tag --cleanup-tag`ngit tag -d $tag"
    }
  }

  Write-Step "Push ($($sha.Substring(0, 7)))"
  Invoke-Native 'git push' { git push origin main } | Out-Host

  Write-Step 'CI'
  Wait-WorkflowRun 'ci.yml' 'push' $sha

  Write-Step "GitHub release: $tag"
  $releases = Invoke-Native 'A release-ek lekérdezése' { gh release list --limit 100 --json tagName }
  if ($tag -in @($releases -join "`n" | ConvertFrom-Json | ForEach-Object tagName)) {
    Write-Host 'Már létezik.'
  } else {
    Invoke-Native 'A release létrehozása' { gh release create $tag --target $sha --title $tag --generate-notes } | Out-Host
  }

  Write-Step 'Publikálás az npm-re'
  Wait-WorkflowRun 'publish.yml' 'release' $sha

  Write-Step 'Ellenőrzés az npm-en'
  $deadline = (Get-Date).AddMinutes(5)
  while ($version -notin (Get-PublishedVersions)) {
    if ((Get-Date) -gt $deadline) { throw "A workflow sikeres volt, de a $version 5 perc után sem látszik az npm-en." }
    Start-Sleep -Seconds 10
  }
  Invoke-Native 'git fetch' { git fetch --tags --quiet origin } | Out-Null
  Write-Host "Kész: $name@$version" -ForegroundColor Green
  Write-Host "https://www.npmjs.com/package/$name/v/$version"
}

Push-Location (Split-Path $PSScriptRoot)
$exitCode = 0
try {
  Invoke-Release
} catch {
  Write-Host "`nHIBA: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host 'A hiba javítása után indítsd újra a scriptet: onnan folytatja, ahol tartott.'
  $exitCode = 1
} finally {
  Pop-Location
}
exit $exitCode
