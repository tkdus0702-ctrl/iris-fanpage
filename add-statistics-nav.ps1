$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$files = @('app/page.tsx','app/wiki/components/WikiShell.tsx','app/covers/page.tsx','app/shorts/page.tsx','app/notice/page.tsx','app/admin/page.tsx')
$utf8 = New-Object System.Text.UTF8Encoding($false)
foreach ($relative in $files) {
  $path = Join-Path $root $relative
  if (!(Test-Path $path)) { Write-Warning "Missing: $relative"; continue }
  $old = [IO.File]::ReadAllText($path)
  if ($old.Contains('/statistics')) { continue }
  $new = $old.Replace('{ name: "Notice", href: "/notice" },', '{ name: "Notice", href: "/notice" },' + "`r`n" + '  { name: "Statistics", href: "/statistics" },')
  $new = $new.Replace("['Notice','/notice']", "['Notice','/notice'],['Statistics','/statistics']")
  $new = $new.Replace("['Notice','/notice','공지 · 고정 · 동기화']", "['Notice','/notice','공지 · 고정 · 동기화'],['Statistics','/statistics','활동 통계 조회']")
  if ($new -eq $old) { Write-Warning "Nav pattern not found: $relative"; continue }
  Copy-Item $path ($path + '.statistics.bak') -Force
  [IO.File]::WriteAllText($path,$new,$utf8)
  Write-Host "Updated: $relative"
}
