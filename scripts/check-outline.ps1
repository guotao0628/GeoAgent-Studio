# Local check only. Never copy the manuscript into the website repository.
param([Parameter(Mandatory)][string]$Document)
$ErrorActionPreference = 'Stop'
$parts = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../src/data/book-outline.json') | ConvertFrom-Json
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Document).Path)
try {
    $reader = [IO.StreamReader]::new($archive.GetEntry('word/document.xml').Open())
    try { [xml]$doc = $reader.ReadToEnd() } finally { $reader.Dispose() }
} finally { $archive.Dispose() }
$lines = $doc.GetElementsByTagName('w:p') | ForEach-Object {
    (($_.GetElementsByTagName('w:t') | ForEach-Object { $_.InnerText }) -join '').Trim()
}
$partTitles = @($lines | Where-Object { $_ -match '^第[一二三四]篇\s+' } | Select-Object -First 4)
$chapters = @($lines | Where-Object { $_ -match '^第\d+章\s+' })
if ($partTitles.Count -ne 4 -or $chapters.Count -ne 16) { throw 'Review outline structure locally.' }
$errorsFound = @()
for ($i=0; $i -lt 4; $i++) {
    if (($partTitles[$i] -replace '^第[一二三四]篇\s+','') -cne $parts[$i].zh) { $errorsFound += "part $($i+1)" }
}
for ($i=0; $i -lt 16; $i++) {
    $prefix = '^第'+($i+1)+'章\s+'
    if (($chapters[$i] -replace $prefix,'') -cne $parts.chapters[$i].zh) { $errorsFound += "chapter $($i+1)" }
}
if ($errorsFound.Count) { throw ('Review headings: '+($errorsFound -join ', ')) }
Write-Output 'Verified 4 part titles and 16 chapter titles against the supplied document.'
