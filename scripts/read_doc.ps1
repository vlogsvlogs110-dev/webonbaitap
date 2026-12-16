try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $docPath = 'C:\Users\Trung\Downloads\CauhoiOODB full.doc'
    $doc = $word.Documents.Open($docPath)
    $text = $doc.Content.Text
    Write-Output "Length: $($text.Length)"
    Write-Output "Preview:"
    Write-Output $text.Substring(0, [Math]::Min(1000, $text.Length))
    $doc.Close()
    $word.Quit()
} catch {
    Write-Output "Error: $_"
}
