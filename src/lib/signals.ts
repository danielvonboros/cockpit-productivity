// Ton und Systembenachrichtigung am Ende einer Pomodoro-Phase.
// Browser erlauben Ton erst nach einem Klick, deshalb ruft der Start-Knopf zuerst `unlockAudio()` auf.
let audio: AudioContext | undefined;

export function unlockAudio() {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
  } catch {
    // Kein Web Audio: still bleiben
  }
}

// Weicher Dreiklang, braucht keine Audiodatei
export function chime() {
  unlockAudio();
  if (!audio) return;
  const start = audio.currentTime;
  [659.25, 880, 1318.5].forEach((frequency, index) => {
    const osc = audio!.createOscillator();
    const gain = audio!.createGain();
    const at = start + index * 0.16;
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.16, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.1);
    osc.connect(gain).connect(audio!.destination);
    osc.start(at);
    osc.stop(at + 1.2);
  });
}

export function audioReady() {
  return audio?.state === 'running';
}

export function notificationsSupported() {
  return typeof Notification !== 'undefined';
}

export async function requestNotifications(): Promise<boolean> {
  if (!notificationsSupported()) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  return (await Notification.requestPermission()) === 'granted';
}

export function notify(title: string, body: string) {
  if (!notificationsSupported() || Notification.permission !== 'granted') return;
  try {
    new Notification(title, { body, icon: './favicon.svg', tag: 'cockpit-pomodoro' });
  } catch {
    // Manche Umgebungen (z. B. file://) lehnen Benachrichtigungen ab
  }
}
