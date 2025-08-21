<?php
// Simple font fetcher: downloads .woff2 files into public/fonts.
// Requires allow_url_fopen or curl. Update sources if needed.
$manifestPath = __DIR__ . '/../resources/config/fonts.json';
$destDir = __DIR__ . '/../public/fonts';
@mkdir($destDir, 0775, true);
$fonts = json_decode(file_get_contents($manifestPath), true);

// Google Fonts direct .woff2 URLs vary by subset; here we map a sane default set.
// You can edit $sources to point to your own hosted files/CDN if preferred.
$sources = [
  'Inter' => 'https://fonts.gstatic.com/s/inter/v12/UcCo3Fwr4Y2M-12zQ.woff2',
  'Roboto' => 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxP.woff2',
  'Open Sans' => 'https://fonts.gstatic.com/s/opensans/v34/mem8YaGs126MiZpBA-UFUK0Udc1G.woff2',
  // ... add/adjust mappings as needed ...
];

foreach ($fonts as $f) {
  $name = trim($f['name']);
  $file = $f['file'];
  $url = $sources[$name] ?? null;
  if (!$url) {
    echo "No source URL mapped for {$name}, skipping {$file}\n";
    continue;
  }
  $dest = $destDir . '/' . $file;
  echo "Downloading {$name} -> {$dest}\n";
  $data = @file_get_contents($url);
  if ($data === false) {
    echo "Failed to download: {$url}\n";
    continue;
  }
  file_put_contents($dest, $data);
}
echo "Done. Ensure public/fonts contains .woff2 files, then run: php flarum cache:clear\n";
