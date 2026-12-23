const byId = (id) => document.getElementById(id);

// Stage: silhouette and reveal preview
const stage = byId('stage');
const nameInput = byId('nameInput');
const stageName = byId('stageName');
const stageMascot = byId('stageMascot');
const revealButton = byId('revealButton');

let audioContext = null;

function playFanfare() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext ??= new AudioContextClass();
  audioContext.resume();

  let start = audioContext.currentTime;
  for (const [frequency, duration] of [[523.25, 0.12], [659.25, 0.12], [783.99, 0.12], [1046.5, 0.28]]) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'square';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
    start += duration + 0.04;
  }
}

function setRevealed(revealed) {
  stage.classList.toggle('is-revealed', revealed);
  stageName.textContent = revealed ? `It's ${nameInput.value.trim() || 'Someone'}!`.toUpperCase() : '';
  stageMascot.alt = revealed
    ? 'Pykemon, a blue and yellow cartoon python'
    : 'A mystery character in silhouette';
  revealButton.textContent = revealed ? 'Hide again' : 'Reveal';
}

byId('stageForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const revealed = !stage.classList.contains('is-revealed');
  setRevealed(revealed);
  if (revealed) playFanfare();
});

nameInput.addEventListener('input', () => setRevealed(false));

for (const radio of document.querySelectorAll('input[name="theme"]')) {
  if (radio.checked) stage.dataset.theme = radio.value;
  radio.addEventListener('change', () => {
    stage.dataset.theme = radio.value;
  });
}

// Sample clip: jump to a beat
const clip = byId('clip');
for (const button of document.querySelectorAll('[data-seek]')) {
  button.addEventListener('click', () => {
    clip.currentTime = Number(button.dataset.seek);
    clip.play().catch(() => {});
  });
}

// Copy buttons
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    let message = 'Copied';
    try {
      await navigator.clipboard.writeText(byId(button.dataset.copy).textContent);
    } catch {
      message = 'Select the text to copy it';
    }
    button.textContent = message;
    byId('copyStatus').textContent = message;
    setTimeout(() => {
      button.textContent = 'Copy';
      byId('copyStatus').textContent = '';
    }, 2000);
  });
}

// Downloads: point at the newest release that actually has installers.
// Some releases ship without assets, so "latest" alone is not reliable.
// The links in the HTML stay as they are if GitHub cannot be reached.
const installerSuffix = { macos: '.dmg', windows: '.exe', linux: '.AppImage' };

async function refreshDownloads() {
  const response = await fetch('https://api.github.com/repos/AtaCanYmc/who-is-that-pykemon/releases?per_page=20');
  if (!response.ok) return;
  const releases = (await response.json()).filter((release) => !release.draft && !release.prerelease);

  for (const [platform, suffix] of Object.entries(installerSuffix)) {
    const asset = releases.flatMap((release) => release.assets).find(({ name }) => name.endsWith(suffix));
    if (!asset) continue;
    document.querySelector(`[data-asset="${platform}"]`).href = asset.browser_download_url;
    document.querySelector(`[data-size="${platform}"]`).textContent = `${(asset.size / 1024 ** 2).toFixed(1)} MB`;
  }
}

refreshDownloads().catch(() => {});
