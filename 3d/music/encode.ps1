# WAV를 Windows 기본 변환기로 MP3(128kbps)로 바꾼다: encode.ps1 <WAV 폴더> <출력 폴더>
param([string]$From, [string]$To)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime], [Windows.Media.Transcoding.MediaTranscoder, Windows.Media, ContentType = WindowsRuntime], [Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media, ContentType = WindowsRuntime]
$ext = [System.WindowsRuntimeSystemExtensions].GetMethods()
$op = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$act = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress`1' })[0]
function Wait-Op($o, $t) { $k = $op.MakeGenericMethod($t).Invoke($null, @($o)); $k.Wait(); $k.Result }
$From = (Resolve-Path $From).Path; $To = (Resolve-Path $To).Path
$folder = Wait-Op ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($To)) ([Windows.Storage.StorageFolder])
foreach ($f in Get-ChildItem $From -Filter *.wav) {
  $src = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $dst = Wait-Op ($folder.CreateFileAsync($f.BaseName + '.mp3', [Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
  $p = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp3([Windows.Media.MediaProperties.AudioEncodingQuality]::Medium); $p.Audio.Bitrate = 128000; $p.Audio.SampleRate = 44100; $p.Audio.ChannelCount = 2
  $job = Wait-Op ((New-Object Windows.Media.Transcoding.MediaTranscoder).PrepareFileTranscodeAsync($src, $dst, $p)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
  if (-not $job.CanTranscode) { throw "$($f.Name): $($job.FailureReason)" }
  $act.MakeGenericMethod([double]).Invoke($null, @($job.TranscodeAsync())).Wait()
  "$($f.BaseName) $((Get-Item (Join-Path $To ($f.BaseName + '.mp3'))).Length)"
}
