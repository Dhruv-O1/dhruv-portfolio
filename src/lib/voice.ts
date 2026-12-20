// Jarvis's voice: the browser's own speech (Web Speech API), no audio files and no network.
// A calm British voice when the device has one. The visitor can mute it from the terminal;
// the choice is saved. Browsers only speak after the visitor has typed or clicked, which is
// always true here, because Jarvis is opened by typing.

const MUTE_KEY = "jarvis:muted";

export const voiceMuted = () => {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
};

export function setVoiceMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {}
  if (muted) stopVoice();
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  const named = ["Daniel", "Google UK English Male", "Microsoft Ryan", "Microsoft George", "Arthur", "Oliver"];
  return (
    voices.find((v) => named.some((n) => v.name.includes(n))) ??
    voices.find((v) => v.lang === "en-GB") ??
    voices.find((v) => v.lang.startsWith("en"))
  );
}

/** Sentences with the "sudo hire dhruv" command are shown, never read out. */
const withoutSudo = (text: string) =>
  (text.match(/[^.!?]+[.!?]*/g) ?? [text])
    .filter((s) => !/sudo/i.test(s))
    .join("")
    .trim() || "The command is on your screen.";

/** Words that read badly aloud, written the way they should sound. */
const spoken = (text: string) =>
  withoutSudo(text)
    .replace(/`/g, "the backtick key")
    .replace(/Ctrl\+U/g, "control U")
    .replace(/dhruv\.help\(\)/g, "dhruv dot help")
    .replace(/UDP/g, "U D P")
    .replace(/[…]/g, "...");

export function jarvisSay(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window) || voiceMuted()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(spoken(text));
  const voice = pickVoice();
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  } else u.lang = "en-GB";
  u.rate = 1.02;
  u.pitch = 0.9;
  synth.speak(u);
}

export function stopVoice() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
