Add-Type -AssemblyName System.Drawing

# Crop How It Works photo (from 694x1024 image)
$src1 = [System.Drawing.Bitmap]::FromFile('public/how-it-works.png')
$crop1 = $src1.Clone([System.Drawing.Rectangle]::new(32, 32, 630, 460), $src1.PixelFormat)
$crop1.Save('public/how-it-works-photo.png')
$crop1.Dispose()
$src1.Dispose()

# Crop Trust & Verification photo (from 346x510 image)
$src2 = [System.Drawing.Bitmap]::FromFile('public/trust-verification.png')
$crop2 = $src2.Clone([System.Drawing.Rectangle]::new(16, 16, 314, 230), $src2.PixelFormat)
$crop2.Save('public/trust-verification-photo.png')
$crop2.Dispose()
$src2.Dispose()

Write-Output "Successfully cropped both photos!"
