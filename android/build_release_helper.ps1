Set-Location 'C:\Users\purus\OneDrive\Desktop\fitlife\android'
$od = Join-Path $env:LOCALAPPDATA 'Microsoft\OneDrive\OneDrive.exe'
if (Test-Path $od) { Start-Process -FilePath $od -ArgumentList '/pause' -NoNewWindow -WindowStyle Hidden; Write-Host 'OneDrive pause requested' } else { Write-Host 'OneDrive not found' }
& .\gradlew.bat --stop

# Remove build artifacts
Remove-Item -LiteralPath 'app\build' -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath 'build' -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath '.gradle' -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -LiteralPath '..\node_modules\@capacitor\android\capacitor\build' -Recurse -Force -ErrorAction SilentlyContinue

# Ensure keystore exists
if (-not (Test-Path 'keystore')) { New-Item -ItemType Directory -Path 'keystore' | Out-Null; Write-Host 'Created keystore dir' } else { Write-Host 'keystore dir exists' }
if (-not (Test-Path 'keystore\release.keystore')) {
    Write-Host 'Generating keystore...'
    & keytool -genkeypair -v -keystore 'keystore\release.keystore' -storepass changeit -alias fitlife -keyalg RSA -keysize 2048 -validity 10000 -keypass changeit -dname "CN=FitLife, OU=Dev, O=FitLife, L=City, S=State, C=IN"
} else { Write-Host 'Keystore already exists' }

# Write keystore.properties
$kv = "storeFile=keystore/release.keystore`nstorePassword=changeit`nkeyAlias=fitlife`nkeyPassword=changeit"
Set-Content -Path 'keystore.properties' -Value $kv -Encoding ascii

# Java and SDK checks
java -version
javac -version
$env:ANDROID_SDK_ROOT='C:\Users\purus\AppData\Local\Android\Sdk'
$env:PATH = $env:PATH + ';' + $env:ANDROID_SDK_ROOT + '\platform-tools;' + $env:ANDROID_SDK_ROOT + '\tools\bin'
Write-Host 'ANDROID_SDK_ROOT set to' $env:ANDROID_SDK_ROOT

# Clean and build
& .\gradlew.bat clean
Write-Host 'Starting assembleRelease (logs -> build_log.txt)'
& .\gradlew.bat assembleRelease --info > build_log.txt 2>&1
$rc = $LASTEXITCODE
Write-Host 'Gradle exit code:' $rc

# Show produced APKs
if (Test-Path 'app\build\outputs\apk\release') { Get-ChildItem -Path 'app\build\outputs\apk\release' -Filter *.apk -Recurse | Select-Object -Property FullName } else { Write-Host 'APK output dir not found' }

Write-Host '--- tail of build_log.txt ---'
if (Test-Path 'build_log.txt') { Get-Content build_log.txt -Tail 200 } else { Write-Host 'build_log.txt not found' }
