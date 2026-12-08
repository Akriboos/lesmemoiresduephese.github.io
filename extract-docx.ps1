Add-Type -AssemblyName System.IO.Compression.FileSystem
$docPath = "C:\Users\A-Daniel Ryan\Desktop\Kallion的故事.docx"
$zip = [System.IO.Compression.ZipFile]::OpenRead($docPath)
$entry = $zip.Entries | Where-Object { $_.FullName -eq "word/document.xml" }
$stream = $entry.Open()
$reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
$content = $reader.ReadToEnd()
$reader.Close()
$zip.Dispose()
# Extract text from XML
$text = $content -replace '<[^>]+>', "`n" -replace "`n`n+", "`n" -replace '&amp;', '&' -replace '&lt;', '<' -replace '&gt;', '>'
$outPath = "C:\Users\A-Daniel Ryan\Desktop\以弗所的回忆\kallion-story.txt"
[System.IO.File]::WriteAllText($outPath, $text, [System.Text.Encoding]::UTF8)
Write-Output "Extracted to $outPath, length: $($text.Length)"
