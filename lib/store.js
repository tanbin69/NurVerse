// Demo storage in the browser. Replace with the Express API later.
export function loadSaved() {
  try { return JSON.parse(localStorage.getItem("nurverse")) || []; } catch { return []; }
}
export function storeSaved(list) {
  localStorage.setItem("nurverse", JSON.stringify(list));
}
