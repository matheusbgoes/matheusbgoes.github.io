Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Editorial canvas #FAFAF8
$bgColor = [System.Drawing.Color]::FromArgb(250, 250, 248)
$g.Clear($bgColor)

$ink = [System.Drawing.Color]::FromArgb(26, 26, 26)
$muted = [System.Drawing.Color]::FromArgb(85, 85, 85)
$emerald = [System.Drawing.Color]::FromArgb(16, 185, 129)
$emeraldSoft = [System.Drawing.Color]::FromArgb(236, 253, 245)
$border = [System.Drawing.Color]::FromArgb(230, 230, 230)

# Outer editorial card
$cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$borderPen = New-Object System.Drawing.Pen($border, 2)
$g.FillRectangle($cardBrush, 56, 56, 1088, 518)
$g.DrawRectangle($borderPen, 56, 56, 1088, 518)

# Subtle emerald accent bar on left
$accentBrush = New-Object System.Drawing.SolidBrush($emerald)
$g.FillRectangle($accentBrush, 56, 56, 10, 518)

# Fonts (Georgia closely mirrors Playfair Display in Windows GDI+)
$fontName = New-Object System.Drawing.Font("Georgia", 62, [System.Drawing.FontStyle]::Regular)
$fontRole = New-Object System.Drawing.Font("Consolas", 16, [System.Drawing.FontStyle]::Bold)
$fontSub  = New-Object System.Drawing.Font("Segoe UI", 18, [System.Drawing.FontStyle]::Regular)
$fontPill = New-Object System.Drawing.Font("Consolas", 15, [System.Drawing.FontStyle]::Bold)

$inkBrush = New-Object System.Drawing.SolidBrush($ink)
$mutedBrush = New-Object System.Drawing.SolidBrush($muted)
$emeraldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(4, 120, 87))
$softBrush = New-Object System.Drawing.SolidBrush($emeraldSoft)
$emeraldPen = New-Object System.Drawing.Pen($emerald, 2.5)
$inkPen = New-Object System.Drawing.Pen($ink, 2.2)

# Pill badge top-left inside card
$g.FillRectangle($softBrush, 112, 108, 360, 38)
$g.DrawString("PORTFOLIO · OPEN TO WORK", $fontPill, $emeraldBrush, 128, 116)

# Name & Subtitle
$g.DrawString("Matheus Góes", $fontName, $inkBrush, 106, 180)
$g.DrawString("BACKEND · DATA ENGINEERING · APPLIED AI", $fontRole, $mutedBrush, 114, 286)
$g.DrawString("Node.js · Java (Spring Boot) · Python · SQL · AWS · RAG/LLMs", $fontSub, $mutedBrush, 114, 344)

# Domain pill bottom-left
$g.FillRectangle($inkBrush, 112, 434, 410, 56)
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.DrawString("matheusbgoes.github.io", $fontPill, $whiteBrush, 146, 451)

# Simple crisp geometric cube on right side
$cx = 920
$cy = 290
$topPts = [System.Drawing.Point[]]@(
    (New-Object System.Drawing.Point($cx, ($cy - 105))),
    (New-Object System.Drawing.Point(($cx + 95), ($cy - 52))),
    (New-Object System.Drawing.Point($cx, ($cy + 2))),
    (New-Object System.Drawing.Point(($cx - 95), ($cy - 52)))
)
$leftPts = [System.Drawing.Point[]]@(
    (New-Object System.Drawing.Point(($cx - 95), ($cy - 52))),
    (New-Object System.Drawing.Point($cx, ($cy + 2))),
    (New-Object System.Drawing.Point($cx, ($cy + 112))),
    (New-Object System.Drawing.Point(($cx - 95), ($cy + 58)))
)
$rightPts = [System.Drawing.Point[]]@(
    (New-Object System.Drawing.Point(($cx + 95), ($cy - 52))),
    (New-Object System.Drawing.Point($cx, ($cy + 2))),
    (New-Object System.Drawing.Point($cx, ($cy + 112))),
    (New-Object System.Drawing.Point(($cx + 95), ($cy + 58)))
)
$g.FillPolygon($softBrush, $topPts)
$g.FillPolygon($cardBrush, $leftPts)
$g.FillPolygon($cardBrush, $rightPts)
$g.DrawPolygon($emeraldPen, $topPts)
$g.DrawPolygon($inkPen, $leftPts)
$g.DrawPolygon($inkPen, $rightPts)

$outPath = "C:\Users\matheus.goes\.gemini\antigravity\scratch\portfolio_matheus_goes\public\og-cover.png"
$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
Write-Output "Saved OG cover: $outPath"
