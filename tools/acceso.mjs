import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const cwd=resolve(dirname(fileURLToPath(import.meta.url)),'..')
if(!existsSync(resolve(cwd,'src-tauri/target/debug/metis-desktop.exe'))) throw Error('Primero compila el ejecutable de prueba.')
const script=`
$ErrorActionPreference = 'Stop'
$exe = (Resolve-Path -LiteralPath '.\\src-tauri\\target\\debug\\metis-desktop.exe').Path
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
if ([string]::IsNullOrWhiteSpace($desktop)) { throw 'No se localizo el escritorio' }
$link = Join-Path $desktop 'METIS Desktop (prueba local).lnk'
$shell = New-Object -ComObject WScript.Shell
$exists = Test-Path -LiteralPath $link
$shortcut = $shell.CreateShortcut($link)
if ($exists -and ($shortcut.TargetPath -ne $exe -or $shortcut.Arguments)) { throw 'Ya existe otro acceso directo con ese nombre. No se ha modificado.' }
if (!$exists) {
 $shortcut.TargetPath = $exe
 $shortcut.WorkingDirectory = Split-Path -Parent $exe
 $shortcut.Description = 'METIS Desktop - Prueba local sin sincronizacion'
 $shortcut.IconLocation = "$exe,0"
 $shortcut.Save()
}
if (!(Test-Path -LiteralPath $link) -or ($shell.CreateShortcut($link)).TargetPath -ne $exe) { throw 'Acceso directo no verificado' }
Write-Output 'Acceso directo de METIS Desktop verificado en el escritorio'
`
execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{cwd,stdio:'inherit'})
