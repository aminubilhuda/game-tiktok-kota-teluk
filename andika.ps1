$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$tts = [Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]::new()
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Language -eq 'id-ID' -and $_.DisplayName -match 'Andika' } | Select-Object -First 1
if (!$voice) { exit 4 }
$tts.Voice = $voice
$data = [Console]::In.ReadToEnd() | ConvertFrom-Json
$tts.Options.SpeakingRate = $data.rate
$tts.Options.AudioPitch = $data.pitch
$tts.Options.AudioVolume = $data.volume
$op = $tts.SynthesizeTextToStreamAsync($data.line)
$method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetGenericArguments().Count -eq 1 } | Select-Object -First 1
$task = $method.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream]).Invoke($null,@($op))
$stream = $task.GetAwaiter().GetResult()
$reader = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($stream)
$reader.CopyTo([Console]::OpenStandardOutput())
$reader.Dispose()
$tts.Dispose()
