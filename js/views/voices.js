// Piper voice manager: every voice of the official catalogue, downloads, roles and previews.
import { icon, esc, toast, $$ } from '../ui.js';
import * as piper from '../piper.js';
import * as tts from '../tts.js';

const SAMPLES = {
  en: 'Good morning. Your IELTS listening test will begin in a few moments. Please read the questions carefully.',
  fr: 'Bonjour, ceci est un aperçu de cette voix.', de: 'Guten Tag, das ist eine Hörprobe dieser Stimme.',
  es: 'Hola, esta es una muestra de esta voz.', it: 'Buongiorno, questo è un esempio di questa voce.',
  pt: 'Olá, este é um exemplo desta voz.', nl: 'Goedendag, dit is een voorbeeld van deze stem.'
};
const mb = b => b >= 1e9 ? `${(b / 1e9).toFixed(1).replace('.', ',')} Go` : `${Math.round(b / 1e6)} Mo`;
const pretty = n => n.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const label = v => `${pretty(v.name)} · ${v.lang.code.replace('_', '-')} · ${v.quality}${v.numSpeakers > 1 ? ` · ${v.numSpeakers} voix` : ''}`;

export async function render(view) {
  view.innerHTML = `<div class="card anim"><p class="muted mb0">Chargement du catalogue Piper…</p></div>`;
  if (!piper.supported()) { view.innerHTML = `<div class="card empty">${icon('alert', 40)}<p>Ce navigateur ne peut pas faire tourner Piper (WebAssembly, Web Audio ou Cache Storage manquant).</p></div>`; return; }
  let cat, inst;
  try { [cat, inst] = await Promise.all([piper.catalog(), piper.installed()]); }
  catch (e) { view.innerHTML = `<div class="card empty">${icon('alert', 40)}<p>${esc(e.message)}</p></div>`; return; }

  const langs = [...new Map(cat.map(v => [v.lang.code, v.lang])).values()].sort((a, b) => a.name_english.localeCompare(b.name_english) || a.code.localeCompare(b.code));
  const en = cat.filter(v => v.lang.family === 'en');
  const total = list => list.reduce((s, v) => s + v.size, 0);
  let filter = 'en', query = '', busy = null; const speakerSel = {};

  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">Voix Piper</h1>
      <p class="muted small">Voix neuronales qui tournent dans l'appareil, sans Internet une fois téléchargées. Le catalogue officiel compte <strong>${cat.length} voix</strong> dans <strong>${langs.length} langues</strong>, dont ${en.length} anglaises. Elles servent au Listening, au vocabulaire et aux questions du Speaking.</p>
      <p class="small mb0" id="v-stats"></p>
      <div class="seg mt" role="group" aria-label="Moteur de lecture">${[['auto', 'Auto'], ['piper', 'Piper'], ['web', 'Navigateur']].map(([k, l]) => `<button data-eng="${k}" aria-pressed="${tts.preference() === k}">${l}</button>`).join('')}</div>
      <p class="tiny muted mb0 mt">Auto et Piper : Piper dès qu'une voix est installée, sinon les voix de l'appareil.</p>
    </section>
    <section class="card anim"><h2>Tout installer</h2>
      <div class="btn-row"><button class="btn" data-bulk="starter">${icon('download', 18)} Pack conseillé · ${piper.STARTER.length} voix · ${mb(total(cat.filter(v => piper.STARTER.includes(v.key))))}</button></div>
      <div class="btn-row mt"><button class="btn ghost" data-bulk="en">Toutes les voix anglaises · ${en.length} · ${mb(total(en))}</button><button class="btn ghost" data-bulk="all">Toutes les voix · ${cat.length} · ${mb(total(cat))}</button></div>
      <div id="v-bulk" class="mt" hidden><p class="small mb0" id="v-bulk-txt"></p><progress id="v-bulk-bar" max="1" value="0" style="width:100%"></progress><button class="btn ghost sm" id="v-cancel">Annuler</button></div>
    </section>
    <section class="card anim"><h2>Qui lit quoi</h2>
      <p class="muted small">Les voix choisies pour chaque type de locuteur des enregistrements. Les accents australien et irlandais utilisent les voix britanniques (Piper n'en propose pas).</p>
      <div id="v-roles"></div>
    </section>
    <section class="card anim"><h2>Catalogue</h2>
      <div class="row wrap" style="gap:8px">
        <select id="v-lang" aria-label="Langue"><option value="en">Anglais (${en.length})</option><option value="*">Toutes les langues (${cat.length})</option>${langs.map(l => `<option value="${esc(l.code)}">${esc(l.name_english)} · ${esc(l.country_english)}</option>`).join('')}</select>
        <input type="search" id="v-q" placeholder="Chercher une voix" style="flex:1;min-width:140px">
      </div>
      <div id="v-list" class="mt"></div>
      <p class="tiny muted mt mb0">Voix : <a href="https://github.com/rhasspy/piper" target="_blank" rel="noopener">Piper</a> (rhasspy/piper-voices). Chaque voix a sa propre licence, indiquée dans sa fiche.</p>
    </section>`;

  const stats = async () => {
    const list = cat.filter(v => inst.has(v.key));
    let extra = '';
    try { const e = await navigator.storage.estimate(); extra = ` · espace libre ≈ ${mb(Math.max(0, e.quota - e.usage))}`; } catch {}
    view.querySelector('#v-stats').innerHTML = `<strong>${list.length}</strong> voix installée${list.length > 1 ? 's' : ''} (${mb(total(list))})${extra}`;
  };

  const roles = async () => {
    const r = await piper.autoRoles();
    const enInst = cat.filter(v => inst.has(v.key) && v.lang.family === 'en');
    const box = view.querySelector('#v-roles');
    if (!enInst.length) { box.innerHTML = '<p class="small mb0">Installe au moins une voix anglaise (le pack conseillé suffit).</p>'; return; }
    box.innerHTML = piper.ROLES.map(([acc, g, lab]) => {
      const k = piper.roleKey(acc, g); const cur = r[k] || {}; const v = enInst.find(x => x.key === cur.key);
      const autoName = cur.auto && v ? ` (${esc(pretty(v.name))})` : '';
      return `<div class="mb"><label class="field mb0"><span>${lab}</span>
        <select data-role="${k}"><option value="" ${cur.auto || !cur.key ? 'selected' : ''}>— automatique${autoName} —</option>${enInst.map(x => `<option value="${esc(x.key)}" ${!cur.auto && x.key === cur.key ? 'selected' : ''}>${esc(label(x))}</option>`).join('')}</select></label>
        ${v && v.numSpeakers > 1 ? `<select data-role-sp="${k}" data-role-key="${esc(v.key)}" aria-label="Locuteur" class="mt">${v.speakers.map(s => `<option value="${s.id}" ${s.id === (cur.speaker || 0) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : ''}
        <button class="btn ghost sm mt" data-role-test="${k}">${icon('volume', 16)} Tester</button></div>`;
    }).join('');
    $$('[data-role]', box).forEach(s => s.onchange = () => { const all = piper.getRoles(); if (s.value) all[s.dataset.role] = { key: s.value, speaker: 0 }; else delete all[s.dataset.role]; piper.setRoles(all); roles(); });
    $$('[data-role-sp]', box).forEach(s => s.onchange = () => { const all = piper.getRoles(); all[s.dataset.roleSp] = { key: s.dataset.roleKey, speaker: +s.value }; piper.setRoles(all); roles(); });
    $$('[data-role-test]', box).forEach(b => b.onclick = () => { const [acc, g] = b.dataset.roleTest.split('|'); tts.speak(SAMPLES.en, acc, 0.95, g); });
  };

  const row = v => {
    const has = inst.has(v.key);
    return `<div class="list-item" data-key="${esc(v.key)}" style="display:block">
      <div class="row between wrap" style="gap:6px"><strong>${esc(pretty(v.name))}</strong>
        <span class="row" style="gap:4px"><span class="chip">${esc(v.lang.code.replace('_', '-'))}</span><span class="chip">${esc(v.quality)}</span>${v.gender ? `<span class="chip">${v.gender === 'male' ? 'homme' : 'femme'}</span>` : ''}${has ? `<span class="chip pri">${icon('check', 14)} installée</span>` : ''}</span></div>
      <span class="tiny muted">${esc(v.lang.name_native)} · ${esc(v.lang.country_english)} · ${mb(v.size)}${v.numSpeakers > 1 ? ` · ${v.numSpeakers} locuteurs` : ''}${v.cardUrl ? ` · <a href="${esc(v.cardUrl)}" target="_blank" rel="noopener">fiche et licence</a>` : ''}</span>
      ${has && v.numSpeakers > 1 ? `<select data-sp="${esc(v.key)}" aria-label="Locuteur" class="mt" style="width:100%">${v.speakers.map(s => `<option value="${s.id}" ${s.id === (speakerSel[v.key] || 0) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : ''}
      <div class="btn-row mt">${has
        ? `<button class="btn ghost sm" data-play="${esc(v.key)}">${icon('volume', 16)} Écouter</button><button class="btn ghost sm" data-del="${esc(v.key)}">${icon('x', 16)} Supprimer</button>`
        : `<button class="btn ghost sm" data-dl="${esc(v.key)}">${icon('download', 16)} Télécharger</button>`}</div>
      <progress max="1" value="0" style="width:100%" hidden></progress></div>`;
  };

  const list = () => {
    const q = query.toLowerCase();
    const items = cat.filter(v => (filter === '*' || (filter === 'en' ? v.lang.family === 'en' : v.lang.code === filter)) && (!q || `${v.key} ${v.lang.name_english} ${v.lang.name_native} ${v.lang.country_english}`.toLowerCase().includes(q)));
    const box = view.querySelector('#v-list');
    box.innerHTML = items.length ? items.map(row).join('') : '<p class="muted small">Aucune voix.</p>';
    $$('[data-sp]', box).forEach(s => s.onchange = () => (speakerSel[s.dataset.sp] = +s.value));
    $$('[data-play]', box).forEach(b => b.onclick = () => preview(b));
    $$('[data-dl]', box).forEach(b => b.onclick = () => one(b));
    $$('[data-del]', box).forEach(b => b.onclick = async () => {
      if (!confirm('Supprimer cette voix de l\'appareil ?')) return;
      await piper.remove(b.dataset.del); inst.delete(b.dataset.del); refresh(); toast('Voix supprimée', 'ok');
    });
  };

  const refresh = () => { stats(); roles(); list(); };

  const preview = async b => {
    const v = cat.find(x => x.key === b.dataset.play); const old = b.innerHTML;
    b.disabled = true; b.textContent = 'Synthèse…';
    try {
      tts.stopAll();
      const audio = await piper.synth(v.key, SAMPLES[v.lang.family] || `${v.lang.name_native}.`, { speaker: speakerSel[v.key] || 0 });
      b.textContent = 'Lecture…'; await piper.playPcm(audio).ended;
    } catch (e) { toast(e.message, 'bad'); }
    b.disabled = false; b.innerHTML = old;
  };

  const one = async b => {
    if (busy) { toast('Un téléchargement est déjà en cours'); return; }
    const key = b.dataset.dl; const item = b.closest('[data-key]'); const bar = item.querySelector('progress');
    busy = new AbortController(); b.disabled = true; bar.hidden = false;
    try { await piper.download(key, (l, t) => { bar.value = l / t; b.textContent = `${Math.round((l / t) * 100)} %`; }, busy.signal); inst.add(key); toast('Voix installée', 'ok'); }
    catch (e) { if (e.name !== 'AbortError') toast(e.message, 'bad'); }
    busy = null; refresh();
  };

  const bulk = async which => {
    if (busy) { toast('Un téléchargement est déjà en cours'); return; }
    const pool = which === 'starter' ? cat.filter(v => piper.STARTER.includes(v.key)) : which === 'en' ? en : cat;
    const todo = pool.filter(v => !inst.has(v.key));
    if (!todo.length) { toast('Déjà tout installé', 'ok'); return; }
    const need = total(todo);
    try {
      const e = await navigator.storage.estimate();
      if (e.quota - e.usage < need * 1.05 && !confirm(`Il faut ${mb(need)} mais le navigateur n'accorde qu'environ ${mb(Math.max(0, e.quota - e.usage))}. Les dernières voix risquent d'échouer. Continuer ?`)) return;
    } catch {}
    if (need > 1e9 && !confirm(`Télécharger ${todo.length} voix (${mb(need)}) ? Utilise le Wi-Fi.`)) return;
    busy = new AbortController();
    const box = view.querySelector('#v-bulk'), txt = view.querySelector('#v-bulk-txt'), bar = view.querySelector('#v-bulk-bar');
    box.hidden = false; let doneBytes = 0, ok = 0, failed = 0;
    for (const [i, v] of todo.entries()) {
      if (busy.signal.aborted) break;
      txt.textContent = `${i + 1}/${todo.length} · ${pretty(v.name)} (${v.lang.code})`;
      try {
        await piper.download(v.key, l => { bar.value = (doneBytes + l) / need; }, busy.signal);
        inst.add(v.key); ok++;
      } catch (e) {
        if (e.name === 'AbortError') break;
        failed++; console.warn(v.key, e);
        if (/quota/i.test(e.message || e.name)) { toast('Espace de stockage plein', 'bad'); break; }
      }
      doneBytes += v.size; bar.value = doneBytes / need;
      if (i % 5 === 4) stats();
    }
    busy = null; box.hidden = true;
    toast(`${ok} voix installée${ok > 1 ? 's' : ''}${failed ? ` · ${failed} échec${failed > 1 ? 's' : ''}` : ''}`, failed ? 'bad' : 'ok');
    refresh();
  };

  $$('[data-eng]', view).forEach(b => b.onclick = () => { tts.setEngine(b.dataset.eng); $$('[data-eng]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  $$('[data-bulk]', view).forEach(b => b.onclick = () => bulk(b.dataset.bulk));
  view.querySelector('#v-cancel').onclick = () => busy && busy.abort();
  view.querySelector('#v-lang').onchange = e => { filter = e.target.value; list(); };
  view.querySelector('#v-q').oninput = e => { query = e.target.value; list(); };
  refresh();

  return () => { busy && busy.abort(); tts.stopAll(); };
}
