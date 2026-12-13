const STORAGE_KEY = 'mfcalc_saved_scenarios_v1';
const UPDATE_EVENT = 'mfcalc:scenarios-updated';
const MAX_SCENARIOS = 6;

export function getSavedScenarios() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function notify() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  }
}

export function saveScenario(scenario) {
  if (typeof window === 'undefined') return [];
  const current = getSavedScenarios();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    ...scenario,
  };
  const next = [entry, ...current].slice(0, MAX_SCENARIOS);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  notify();
  return next;
}

export function deleteScenario(id) {
  if (typeof window === 'undefined') return [];
  const next = getSavedScenarios().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  notify();
  return next;
}

export function clearScenarios() {
  if (typeof window === 'undefined') return [];
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  notify();
  return [];
}

export const SCENARIOS_EVENT = UPDATE_EVENT;
