import { loadJournalState } from "../src/state/state.js";
import { initStandaloneJournal } from "../src/ui/panels.js";

export function mount(storage) {
  loadJournalState(storage);
  initStandaloneJournal();
}
