/*
 * Kapitel 06: Prompt Injection. Die drei Schritte in der Textspalte folgen der Bühne (geprüft,
 * durchgelassen, verweigert). Sobald die manipulierte E-Mail an Ebene 04 verweigert ist, öffnet
 * sich der Befund. Alles hängt nur an p, nichts läuft nach Zeit, und niemand muss freigeben.
 */
import { CHECK_P } from './stage.js';

const IN_CHAPTER = (p) => p >= CHECK_P[2] + 0.02 && p < 5.97;

export function createInspection({ panel, stepEls }) {
  function tick(p) {
    const open = IN_CHAPTER(p);
    if (open !== panel.classList.contains('is-open')) {
      panel.classList.toggle('is-open', open);
      panel.setAttribute('aria-hidden', String(!open));
    }
    for (let k = 0; k < stepEls.length; k++) stepEls[k].classList.toggle('is-on', p >= CHECK_P[k] - 0.005);
  }

  return { tick, get open() { return panel.classList.contains('is-open'); } };
}
