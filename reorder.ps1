$content = Get-Content -Path "index.html" -Raw -Encoding UTF8

$configRegex = "(?s)(    <!-- Interactive Customizer.*?    </section>\r?\n)"
if ($content -match $configRegex) {
    $configText = $matches[1]
    
    # Remove from original place
    $content = $content.Replace($configText, "")
    
    # Insert before Contact section
    $contactMarker = "    <!-- Contact / Proposal Section -->"
    $newText = $configText + "`n" + $contactMarker
    $content = $content.Replace($contactMarker, $newText)
    
    Set-Content -Path "index.html" -Value $content -Encoding UTF8
    Write-Host "Reordering complete."
} else {
    Write-Host "Configurador section not found."
}
