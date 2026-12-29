@echo off
echo Pemasangan suara Microsoft Andika memerlukan Windows Update dan izin administrator.
powershell.exe -NoProfile -Command "try { $p=Start-Process -FilePath ($env:SystemRoot+'\System32\Dism.exe') -Verb RunAs -ArgumentList '/Online','/Add-Capability','/CapabilityName:Language.Basic~~~id-ID~0.0.1.0','/CapabilityName:Language.TextToSpeech~~~id-ID~0.0.1.0','/NoRestart' -PassThru -Wait; exit $p.ExitCode } catch { Write-Host $_.Exception.Message; exit 1 }"
if "%errorlevel%"=="3010" (
 echo Mulai ulang Windows lalu buka kembali game.
) else if "%errorlevel%"=="0" (
 powershell.exe -NoProfile -Command "if ([Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]::AllVoices | Where-Object { $_.Language -eq 'id-ID' -and $_.DisplayName -match 'Andika' }) { Write-Host 'Andika siap. Klik Tes suara di dashboard.' } else { Write-Host 'Andika belum terdeteksi. Mulai ulang Windows lalu tes lagi.' }" 
) else (
 echo Pemasangan belum berhasil. Cek Windows Update atau tambahkan suara Indonesia lewat Settings, Time and Language, Speech.
)
pause
