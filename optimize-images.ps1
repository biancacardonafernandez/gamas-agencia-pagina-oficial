# Script para convertir imágenes a WebP - Requiere ffmpeg instalado
# Uso: .\optimize-images.ps1

# Verificar si ffmpeg está instalado
$ffmpeg = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpeg) {
    Write-Error "ffmpeg no está instalado. Instálalo desde: https://ffmpeg.org/download.html"
    exit
}

$imgPath = ".\img"
$qualityWebP = 80  # Calidad WebP (0-100)
$qualityJPG = 85   # Calidad JPG (0-100)

Write-Host "=== Iniciando optimización de imágenes ===" -ForegroundColor Green

# Convertir PNG a WebP
$pngFiles = @(
    "logo gamas sin fondo.png",
    "bianca.png",
    "jhenny.png",
    "nathi.png",
    "ale.png",
    "photobashing despues.png",
    "pieza grafica boba lab.png",
    "pieza grafica para mi cosecha.png",
    "campaña 1.png"
)

foreach ($file in $pngFiles) {
    $srcPath = Join-Path $imgPath $file
    $destPath = Join-Path $imgPath ($file -replace '\.png$', '.webp')
    
    if (Test-Path $srcPath) {
        Write-Host "Convirtiendo: $file → $(Split-Path $destPath -Leaf)" -ForegroundColor Cyan
        
        # Convertir a WebP
        & ffmpeg -i $srcPath -c:v libwebp -q:v $qualityWebP "$destPath" -y 2>&1 | 
            Where-Object { $_ -like "*File*" -or $_ -like "*size*" }
        
        if (Test-Path $destPath) {
            $origSize = (Get-Item $srcPath).Length / 1KB
            $newSize = (Get-Item $destPath).Length / 1KB
            $saved = [math]::Round(100 - ($newSize / $origSize * 100), 1)
            Write-Host "✓ Guardado: $file ($origSize KB → $newSize KB, -$saved%)" -ForegroundColor Green
        }
    }
}

# Convertir JPG a WebP y optimizar JPG
$jpgFiles = @(
    "facebook.jpg",
    "campaña 2.jpeg"
)

foreach ($file in $jpgFiles) {
    $srcPath = Join-Path $imgPath $file
    
    if (Test-Path $srcPath) {
        # Convertir a WebP
        $webpDest = Join-Path $imgPath ($file -replace '\.(jpg|jpeg)$', '.webp')
        Write-Host "Convirtiendo: $file → $(Split-Path $webpDest -Leaf)" -ForegroundColor Cyan
        & ffmpeg -i $srcPath -c:v libwebp -q:v $qualityWebP "$webpDest" -y 2>&1 | 
            Where-Object { $_ -like "*File*" -or $_ -like "*size*" }
        
        # Optimizar JPG original con calidad reducida
        $jpgOptim = Join-Path $imgPath ($file -replace '\.(jpg|jpeg)$', '-opt.jpg')
        Write-Host "Optimizando: $file" -ForegroundColor Cyan
        & ffmpeg -i $srcPath -q:v $qualityJPG "$jpgOptim" -y 2>&1 | 
            Where-Object { $_ -like "*File*" -or $_ -like "*size*" }
        
        $origSize = (Get-Item $srcPath).Length / 1KB
        $newSize = (Get-Item $webpDest).Length / 1KB
        $saved = [math]::Round(100 - ($newSize / $origSize * 100), 1)
        Write-Host "✓ WebP: $file ($origSize KB → $newSize KB, -$saved%)" -ForegroundColor Green
    }
}

Write-Host "✓ Optimización completada" -ForegroundColor Green
Write-Host "Nota: Reemplaza las imágenes originales con las versiones .webp en el HTML" -ForegroundColor Yellow
