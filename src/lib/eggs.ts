// Easter eggs: a small shared store. Each egg found is saved (localStorage) and announced with a
// window event, so the footer counter and the terminal stay in step. See DESIGN.md ("Easter eggs").

export const EGGS = {
  console: { name: "The console", hint: "Developers open dev tools. Look in the console." },
  source: { name: "The page source", hint: "View the page source. A password hides at the top." },
  headers: { name: "The response headers", hint: "Check the Network tab. One header has a password." },
  humans: { name: "humans.txt", hint: "Some sites have a file for humans, not robots." },
  terminal: { name: "This terminal", hint: "" },
  shortcuts: { name: "Keyboard shortcuts", hint: "Ask the keyboard for help: press ?" },
  horse: { name: "The horse", hint: "Something in the footer likes to gallop." },
  volley: { name: "The volleyball", hint: "A ball hides in the About section. Keep it up 3 times." },
  jarvis: { name: "The assistant", hint: "Every genius in a suit has an assistant. Type its name." },
  peaky: { name: "By order of the Peaky Blinders", hint: "A family from Birmingham. Type their first word." },
} as const;

export type EggId = keyof typeof EGGS;
export const EGG_IDS = Object.keys(EGGS) as EggId[];

const KEY = "eggs:found";
export const EGGS_EVENT = "eggs:change";

export function foundEggs(): EggId[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list.filter((id): id is EggId => id in EGGS) : [];
  } catch {
    return [];
  }
}

/** Mark an egg as found. Returns true the first time. */
export function findEgg(id: EggId): boolean {
  const have = foundEggs();
  if (have.includes(id)) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify([...have, id]));
  } catch {}
  window.dispatchEvent(new CustomEvent(EGGS_EVENT));
  return true;
}

/** Ask an egg to play: "terminal" (detail: text to put in the prompt), "horse", "peaky", "jarvis". */
export function eggSignal(name: "terminal" | "horse" | "peaky" | "jarvis", detail?: string) {
  window.dispatchEvent(new CustomEvent(`egg:${name}`, { detail }));
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
