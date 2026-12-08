const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Copy docx to temp with ASCII name
const srcPath = 'C:\\Users\\A-Daniel Ryan\\Desktop\\Kallion的故事.docx';
const tmpPath = 'C:\\Users\\A-Daniel Ryan\\AppData\\Local\\Temp\\kallion.docx';
fs.copyFileSync(srcPath, tmpPath);
console.log('Copied to temp');

// Extract docx (it's a zip) using PowerShell
const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead('${tmpPath.replace(/\\/g, '\\\\')}')
$entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' }
$stream = $entry.Open()
$reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
$content = $reader.ReadToEnd()
$reader.Close()
$zip.Dispose()
[System.IO.File]::WriteAllText('C:\\Users\\A-Daniel Ryan\\AppData\\Local\\Temp\\kallion-doc.xml', $content, [System.Text.Encoding]::UTF8)
Write-Output 'OK'
`;
fs.writeFileSync('C:\\Users\\A-Daniel Ryan\\AppData\\Local\\Temp\\extract.ps1', psScript, 'utf8');
execSync('powershell -NoProfile -ExecutionPolicy Bypass -File "C:\\Users\\A-Daniel Ryan\\AppData\\Local\\Temp\\extract.ps1"', { stdio: 'inherit' });

// Parse XML
const xml = fs.readFileSync('C:\\Users\\A-Daniel Ryan\\AppData\\Local\\Temp\\kallion-doc.xml', 'utf8');
const paraRe = /<w:p[^>]*>([\s\S]*?)<\/w:p>/g;
const paragraphs = [];
let m;
while ((m = paraRe.exec(xml)) !== null) {
  const paraContent = m[1];
  const tRe = /<w:t[^>]*>([^<]*)<\/w:t>/g;
  let t;
  let line = '';
  while ((t = tRe.exec(paraContent)) !== null) {
    let txt = t[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)));
    line += txt;
  }
  if (line.trim()) paragraphs.push(line);
}
const outPath = 'C:\\Users\\A-Daniel Ryan\\Desktop\\以弗所的回忆\\kallion-story.txt';
fs.writeFileSync(outPath, paragraphs.join('\n\n'), 'utf8');
console.log('Paragraphs:', paragraphs.length);
console.log('Total chars:', paragraphs.join('').length);
console.log('=== Content preview ===');
paragraphs.slice(0, 5).forEach((p, i) => console.log(`[${i}]`, p.substring(0, 120)));
