import { icon, esc, MODULES, toast, ring, rings, bars, $$, countUp, fmtTime } from '../ui.js';
import { get, update, today, exportJSON, importJSON, reset, streak } from '../store.js';
import { skillBands } from '../scoring.js';
import * as asr from '../asr.js';
import * as cloud from '../cloud.js';
import * as tts from '../tts.js';

let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });

export function render(view) {
  const s = get(); const b = skillBands(s);
  const totalMin = Object.values(s.activity).reduce((a, x) => a + x, 0);
  // 28-day heatmap
  const days = []; for (let i = 27; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(today(d)); }
  const lvl = m => !m ? '' : m < 15 ? 'l1' : m < 40 ? 'l2' : 'l3';
  // band history (last 10 attempts L/R)
  const hist = s.attempts.slice(-12);
  const bandSeries = k => [...s.attempts.filter(a => a.kind === k).map(a => a.band), ...[]];
  const spark = (arr, color) => {
    if (arr.length < 2) return '<span class="muted tiny">Pas encore assez de données</span>';
    const w = 160, h = 40, max = 9, min = 3;
    const pts = arr.slice(-10).map((v, i, a) => `${(i / (a.length - 1)) * w},${h - ((v - min) / (max - min)) * h}`).join(' ');
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" style="overflow:visible"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };
  const series = { listening: bandSeries('listening'), reading: bandSeries('reading'), writing: s.writing.filter(x => x.band).map(x => x.band), speaking: s.speaking.filter(x => x.band).map(x => x.band) };

  view.innerHTML = `
    <section class="card anim">
      <div class="row">
        ${ring(b.overall ? b.overall / 9 : 0, { size: 96, stroke: 10, label: b.overall ?? '–', sub: 'global' })}
        <div class="grow"><h1 class="mb0">Ta progression</h1><div class="muted small">Objectif ${s.profile.target} · ${streak()} jours d'affilée</div></div>
      </div>
      <div class="grid4 mt">
        <div class="kpi"><strong id="k1">0</strong><span>heures</span></div>
        <div class="kpi"><strong id="k2">0</strong><span>exercices</span></div>
        <div class="kpi"><strong id="k3">0</strong><span>leçons</span></div>
        <div class="kpi"><strong id="k4">0</strong><span>copies</span></div>
      </div>
    </section>

    <div class="section-title anim"><h2>Band par épreuve</h2></div>
    ${['listening', 'reading', 'writing', 'speaking'].map(k => `
      <div class="card tight anim">
        <div class="row"><span class="badge-ico" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;background:${MODULES[k].color}">${icon(MODULES[k].icon, 20)}</span>
          <div class="grow"><strong>${MODULES[k].label}</strong><div class="bar" style="margin-top:6px"><i data-bar="${b[k] ? b[k] / 9 : 0}" style="background:${MODULES[k].color}"></i></div></div>
          <strong style="font-size:1.4rem;min-width:44px;text-align:right">${b[k] ?? '–'}</strong></div>
        <div class="mt">${spark(series[k], MODULES[k].color)}</div>
      </div>`).join('')}

    <div class="section-title anim"><h2>28 derniers jours</h2><span class="muted small">${Math.round(totalMin)} min au total</span></div>
    <div class="card anim"><div class="heat">${days.map(d => `<i class="${lvl(s.activity[d])}" title="${d} : ${Math.round(s.activity[d] || 0)} min"></i>`).join('')}</div></div>

    <div class="section-title anim"><h2>Derniers exercices</h2></div>
    ${hist.length ? hist.reverse().map(a => `<div class="list-item anim"><span class="lead" style="background:${MODULES[a.kind].color}">${icon(MODULES[a.kind].icon)}</span><span class="meta"><strong>${a.score}/${a.total} · band ≈ ${a.band}${a.mock ? ' · test complet' : ''}</strong><span>${a.date} · ${fmtTime(a.sec)}</span></span></div>`).join('') : `<div class="empty anim">${icon('chart', 40)}<p>Fais ton premier exercice pour voir ta progression.</p></div>`}

    <a class="list-item anim mt" href="#/errors"><span class="lead" style="background:var(--danger)">${icon('flag')}</span><span class="meta"><strong>Carnet d'erreurs</strong><span>${s.errors.filter(e => !e.reviewed).length} à revoir · ${s.errors.length} au total</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/settings"><span class="lead" style="background:var(--muted-fg)">${icon('settings')}</span><span class="meta"><strong>Réglages & sauvegarde</strong><span>Objectif, date d'examen, export</span></span>${icon('right', 20)}</a>
  `;
  rings(view); bars(view);
  countUp(view.querySelector('#k1'), totalMin / 60, { decimals: 1 });
  countUp(view.querySelector('#k2'), s.attempts.length + s.writing.length + s.speaking.length);
  countUp(view.querySelector('#k3'), Object.keys(s.lessonsDone).length);
  countUp(view.querySelector('#k4'), s.writing.length);
}

export function errors(view) {
  const paint = (filter = 'open') => {
    const s = get();
    const list = s.errors.filter(e => filter === 'all' || !e.reviewed).slice().reverse();
    view.innerHTML = `
      <section class="card anim"><h1 class="mb0">Carnet d'erreurs</h1><p class="muted small">Chaque erreur est une leçon gratuite. Pour chacune : lis l'explication, retrouve l'indice dans le texte, puis explique-toi en une phrase pourquoi tu t'es trompé.</p>
        <div class="seg" role="group"><button data-f="open" aria-pressed="${filter === 'open'}">À revoir (${s.errors.filter(e => !e.reviewed).length})</button><button data-f="all" aria-pressed="${filter === 'all'}">Toutes (${s.errors.length})</button></div>
      </section>
      ${list.length ? list.map(e => `
        <div class="card tight anim" data-id="${e.id}">
          <div class="row between"><span class="chip" style="background:${MODULES[e.kind]?.color};color:#fff">${MODULES[e.kind]?.label || e.kind}</span><span class="chip ${e.unsure ? 'warn' : 'bad'}">${e.unsure ? 'juste mais pas sûr' : 'erreur'}</span></div>
          <p class="mt mb0">${e.n != null ? `<strong>Q${e.n}.</strong> ` : ''}${esc(e.q)}</p>
          <p class="small mb0">Ta réponse : <strong>${esc(e.your || '(vide)')}</strong> · Bonne réponse : <strong style="color:var(--accent)">${esc(e.correct)}</strong></p>
          <p class="small muted">${esc(e.explain)}</p>
          <div class="row between"><span class="tiny muted">${esc(e.title || '')} · ${e.date}</span>
            ${e.reviewed ? `<span class="chip ok">${icon('check', 14)} revue</span>` : `<button class="btn sm green" data-rev="${e.id}">${icon('check', 16)} Compris</button>`}</div>
        </div>`).join('') : `<div class="empty anim">${icon('check', 44)}<p>Rien à revoir. Continue comme ça.</p></div>`}`;
    $$('.seg button', view).forEach(b => b.addEventListener('click', () => paint(b.dataset.f)));
    $$('[data-rev]', view).forEach(b => b.addEventListener('click', () => {
      update(s => { const e = s.errors.find(x => x.id === b.dataset.rev); if (e) { e.reviewed = true; e.reviewedOn = today(); } if (!s.errors.some(x => !x.reviewed)) { /* all clear */ } });
      const card = b.closest('.card');
      if (window.gsap) window.gsap.to(card, { autoAlpha: 0, x: 40, height: 0, padding: 0, margin: 0, duration: 0.35, ease: 'power2.in', onComplete: () => paint(filter) });
      else paint(filter);
      if (!get().errors.some(x => !x.reviewed)) import('../store.js').then(m => m.markPlan('errors'));
    }));
  };
  paint();
}

export function settings(view) {
  const s = get(); const p = s.profile;
  const theme = localStorage.getItem('ieltsgt.theme') || 'auto';
  view.innerHTML = `
    <section class="card anim"><h1>Profil & objectif</h1>
      <label class="field"><span>Prénom</span><input type="text" id="name" value="${esc(p.name)}" autocomplete="given-name"></label>
      <label class="field"><span>Band visé</span><select id="target">${[6, 6.5, 7, 7.5, 8, 8.5, 9].map(v => `<option ${v === +p.target ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label class="field"><span>Date de l'examen</span><input type="date" id="date" value="${esc(p.examDate)}"></label>
      <label class="field"><span>Minutes par jour</span><select id="mins">${[20, 30, 45, 60, 90, 120].map(v => `<option ${v === +p.dailyMinutes ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <button class="btn block" id="save">${icon('check')} Enregistrer</button>
    </section>
    <section class="card anim"><h2>Apparence</h2>
      <div class="seg" role="group">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, l]) => `<button data-theme="${k}" aria-pressed="${theme === k}">${l}</button>`).join('')}</div>
    </section>
    <section class="card anim"><h2>Voix de lecture (Listening, vocabulaire)</h2>
      <p class="muted small"><strong>Piper</strong> : voix neuronales naturelles, identiques sur tous les appareils et hors ligne une fois téléchargées (tout le catalogue officiel, dont 40 voix anglaises). <strong>Navigateur</strong> : voix installées sur l'appareil.</p>
      <div class="seg" role="group" aria-label="Moteur de lecture">${[['auto', 'Auto'], ['piper', 'Piper'], ['web', 'Navigateur']].map(([k, l]) => `<button data-tts="${k}" aria-pressed="${tts.preference() === k}">${l}</button>`).join('')}</div>
      <a class="btn ghost block mt" href="#/voices">${icon('volume', 18)} Gérer les voix Piper</a>
    </section>
    <section class="card anim"><h2>Reconnaissance vocale (Speaking)</h2>
      <p class="muted small">Transcrit ton oral pour compter les mots, le débit et les mots de remplissage. <strong>Hors ligne</strong> : moteur Vosk (Kaldi + OpenFST) qui tourne dans le téléphone, modèle anglais de 40 Mo téléchargé une fois. <strong>Navigateur</strong> : service de Chrome/Edge, en ligne.</p>
      <div class="seg" role="group" aria-label="Moteur">${[['auto', 'Auto'], ['vosk', 'Hors ligne'], ['web', 'Navigateur']].map(([k, l]) => `<button data-asr="${k}" aria-pressed="${asr.preference() === k}">${l}</button>`).join('')}</div>
      <p class="small mt mb0" id="asr-status">${asr.isReady() ? 'Modèle hors ligne installé.' : asr.voskSupported() ? 'Modèle hors ligne pas encore téléchargé.' : 'Hors ligne non pris en charge sur ce navigateur.'} Moteur utilisé : <strong>${{ vosk: 'Vosk hors ligne', web: 'navigateur', none: 'aucun' }[asr.engine()]}</strong>.</p>
      ${asr.voskSupported() ? `<button class="btn ghost block mt" id="asr-dl">${icon('download', 18)} ${asr.isReady() ? 'Vérifier le modèle hors ligne' : 'Télécharger le modèle hors ligne (40 Mo)'}</button>` : ''}
    </section>
    <section class="card anim" id="cloud"></section>
    <section class="card anim"><h2>Installer l'application</h2>
      <p class="muted small">Sur Android/Chrome : bouton ci-dessous ou menu ⋮ → « Installer l'application ». Sur iPhone (Safari) : bouton Partager → « Sur l'écran d'accueil ». Tout fonctionne ensuite hors ligne.</p>
      <button class="btn ghost block" id="install">${icon('download', 18)} Installer</button>
    </section>
    <section class="card anim"><h2>Sauvegarde</h2>
      <p class="muted small">Tes données restent sur cet appareil. Exporte-les régulièrement pour ne rien perdre ou pour changer de téléphone.</p>
      <div class="btn-row"><button class="btn ghost" id="exp">${icon('download', 18)} Exporter</button><label class="btn ghost">${icon('upload', 18)} Importer<input type="file" accept="application/json" id="imp" hidden></label></div>
      <button class="btn danger block mt" id="reset">${icon('x', 18)} Tout effacer</button>
    </section>
    <p class="center tiny muted anim">IELTS GT Coach · projet de Kemil SOWAH · contenus originaux d'entraînement, non affiliés à IELTS / British Council / IDP.<br>Reconnaissance vocale : <a href="https://alphacephei.com/vosk/" target="_blank" rel="noopener">Vosk</a> (Apache-2.0). Voix : <a href="https://github.com/rhasspy/piper" target="_blank" rel="noopener">Piper</a> (MIT, licence propre à chaque voix), espeak-ng (GPL-3.0), ONNX Runtime Web (MIT). Prononciations : <a href="https://freedictionaryapi.com" target="_blank" rel="noopener">FreeDictionaryAPI.com</a> · Wiktionary (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>).</p>`;
  view.querySelector('#save').onclick = () => {
    update(st => Object.assign(st.profile, { name: view.querySelector('#name').value.trim(), target: +view.querySelector('#target').value, examDate: view.querySelector('#date').value, dailyMinutes: +view.querySelector('#mins').value }));
    toast('Enregistré', 'ok');
  };
  $$('[data-theme]', view).forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.theme;
    if (t === 'auto') { localStorage.removeItem('ieltsgt.theme'); delete document.documentElement.dataset.theme; }
    else { localStorage.setItem('ieltsgt.theme', t); document.documentElement.dataset.theme = t; }
    $$('[data-theme]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  view.querySelector('#install').onclick = async () => {
    if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; }
    else toast(window.matchMedia('(display-mode: standalone)').matches ? 'Déjà installée' : 'Utilise le menu du navigateur pour installer');
  };
  $$('[data-tts]', view).forEach(b => b.addEventListener('click', () => {
    tts.setEngine(b.dataset.tts); $$('[data-tts]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  $$('[data-asr]', view).forEach(b => b.addEventListener('click', () => {
    asr.setEngine(b.dataset.asr); $$('[data-asr]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    toast(`Moteur : ${{ vosk: 'Vosk hors ligne', web: 'navigateur', none: 'aucun' }[asr.engine()]}`);
  }));
  const dl = view.querySelector('#asr-dl');
  if (dl) dl.onclick = async () => {
    const st = view.querySelector('#asr-status'); dl.disabled = true;
    try { await asr.loadModel(m => (st.textContent = m)); st.textContent = 'Modèle hors ligne installé et prêt.'; toast('Reconnaissance hors ligne prête', 'ok'); }
    catch (e) { st.textContent = 'Échec du chargement : ' + e.message; toast('Échec du téléchargement', 'bad'); }
    dl.disabled = false;
  };
  const off = cloudSection(view.querySelector('#cloud'));
  view.querySelector('#exp').onclick = exportJSON;
  view.querySelector('#imp').onchange = async e => { try { await importJSON(e.target.files[0]); toast('Données importées', 'ok'); location.hash = '#/'; } catch (err) { toast(err.message, 'bad'); } };
  view.querySelector('#reset').onclick = () => { if (confirm('Effacer toute ta progression ? Cette action est définitive (exporte d\'abord une sauvegarde).')) { reset(); location.hash = '#/welcome'; } };
  return off;
}

// ---------- Cloud sync (Neon: Postgres for progress, Object Storage for Speaking takes) ----------
const fmtDate = d => d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : 'jamais';
const STATUS = { off: 'désactivée', idle: 'à jour', syncing: 'synchronisation…', conflict: 'conflit à résoudre', error: 'erreur réseau', offline: 'hors ligne' };

function cloudSection(box) {
  const draw = () => {
    const i = cloud.info();
    if (!i.enabled) {
      box.innerHTML = `<h2>Synchronisation cloud</h2>
        <p class="muted small">Garde une copie de ta progression et de tes enregistrements Speaking en ligne (base Neon), pour ne rien perdre et reprendre sur un autre appareil. Pas de compte : l'app crée une <strong>clé secrète</strong> propre à toi.</p>
        <button class="btn block" id="c-on">${icon('upload', 18)} Activer la synchro</button>
        <details class="acc mt"><summary>J'ai déjà une clé (autre appareil)</summary>
          <label class="field mt"><span>Clé de synchro</span><input type="text" id="c-key" autocomplete="off" spellcheck="false" placeholder="Colle ta clé ici"></label>
          <button class="btn ghost block" id="c-link">${icon('download', 18)} Récupérer ma progression</button>
          <p class="tiny muted mb0">La progression du cloud remplacera celle de cet appareil.</p></details>`;
      box.querySelector('#c-on').onclick = run(async () => { await cloud.enable(); toast('Synchro activée', 'ok'); });
      box.querySelector('#c-link').onclick = run(async () => {
        const k = box.querySelector('#c-key').value.trim();
        if (!cloud.validKey(k)) throw new Error('Clé invalide');
        if (!confirm('Remplacer la progression de cet appareil par celle du cloud ?')) return;
        const r = await cloud.link(k); toast(r ? 'Progression récupérée' : 'Clé liée (cloud vide)', 'ok'); if (r) location.reload();
      });
      return;
    }
    box.innerHTML = `<h2>Synchronisation cloud</h2>
      <p class="small mb0">État : <strong id="c-st">${STATUS[i.status] || i.status}</strong>${i.dirty && i.status !== 'conflict' ? ' · modifications en attente' : ''}<br><span class="muted">Dernière synchro : ${fmtDate(i.last)} · version ${i.rev}</span></p>
      ${i.status === 'conflict' ? `<div class="card mt" style="border:1px solid var(--warn,#d97706)"><p class="small mt0">Le cloud a une version plus récente <em>et</em> cet appareil a des changements. Laquelle garder ?</p>
        <div class="btn-row"><button class="btn ghost" id="c-keep-local">${icon('upload', 18)} Cet appareil</button><button class="btn ghost" id="c-keep-cloud">${icon('download', 18)} Le cloud</button></div></div>` : ''}
      <div class="btn-row mt"><button class="btn" id="c-push">${icon('upload', 18)} Synchroniser</button><button class="btn ghost" id="c-pull">${icon('download', 18)} Récupérer</button></div>
      <details class="acc mt"><summary>Ma clé (pour un autre appareil)</summary>
        <p class="tiny muted">Garde-la secrète : elle donne accès à tes données. Colle-la sur ton autre appareil dans « J'ai déjà une clé ».</p>
        <code class="small" style="word-break:break-all;display:block" id="c-k">${esc(cloud.key())}</code>
        <button class="btn ghost sm mt" id="c-copy">Copier la clé</button></details>
      <details class="acc mt" id="c-recs"><summary>Mes enregistrements Speaking</summary><div id="c-list" class="small mt">Chargement…</div></details>
      <div class="btn-row mt"><button class="btn ghost sm" id="c-off">Désactiver sur cet appareil</button><button class="btn danger sm" id="c-erase">Effacer mes données du cloud</button></div>`;
    box.querySelector('#c-push').onclick = run(async () => { await cloud.push(); toast('Progression envoyée', 'ok'); });
    box.querySelector('#c-pull').onclick = run(async () => { if (!confirm('Remplacer la progression de cet appareil par celle du cloud ?')) return; await cloud.pull(); toast('Progression récupérée', 'ok'); location.reload(); });
    box.querySelector('#c-keep-local')?.addEventListener('click', run(async () => { await cloud.push({ force: true }); toast('Cloud mis à jour avec cet appareil', 'ok'); }));
    box.querySelector('#c-keep-cloud')?.addEventListener('click', run(async () => { await cloud.pull(); toast('Progression du cloud récupérée', 'ok'); location.reload(); }));
    box.querySelector('#c-copy').onclick = async () => { try { await navigator.clipboard.writeText(cloud.key()); toast('Clé copiée', 'ok'); } catch { toast('Sélectionne la clé et copie-la'); } };
    box.querySelector('#c-off').onclick = () => { if (confirm('Arrêter la synchro sur cet appareil ? Tes données restent ici et dans le cloud (garde ta clé pour les retrouver).')) cloud.disable(); };
    box.querySelector('#c-erase').onclick = run(async () => { if (!confirm('Supprimer définitivement ta progression et tes enregistrements du cloud ? Ils restent sur cet appareil.')) return; await cloud.erase(); toast('Données du cloud effacées', 'ok'); });
    box.querySelector('#c-recs').addEventListener('toggle', e => { if (e.target.open) loadRecs(box.querySelector('#c-list')); });
  };
  const run = fn => async e => {
    const b = e.currentTarget; b.disabled = true;
    try { await fn(); } catch (err) { toast(err instanceof cloud.ConflictError ? 'Conflit : choisis quelle version garder' : err.message, 'bad'); }
    finally { b.disabled = false; draw(); }
  };
  draw();
  return cloud.onChange(() => {
    const st = box.querySelector('#c-st'); const i = cloud.info();
    if (!st || !i.enabled || i.status === 'conflict' || i.status === 'idle') draw(); else st.textContent = STATUS[i.status];
  });
}

async function loadRecs(el) {
  try {
    const recs = await cloud.listRecordings();
    if (!recs.length) { el.innerHTML = '<p class="muted mb0">Aucun enregistrement. Après une cue card (Speaking Part 2), touche « Sauver dans le cloud ».</p>'; return; }
    el.innerHTML = recs.map(r => `<div class="mb" data-id="${esc(r.id)}"><div class="row between"><strong>${esc(r.label || 'Prise')}</strong><button class="btn ghost sm" data-del="${esc(r.id)}" aria-label="Supprimer">${icon('x', 16)}</button></div>
      <span class="tiny muted">${fmtDate(r.createdAt)}${r.durationSec ? ' · ' + fmtTime(r.durationSec) : ''} · ${Math.round(r.sizeBytes / 1024)} Ko</span>
      <audio controls preload="none" src="${esc(r.url)}" style="width:100%;margin-top:4px"></audio></div>`).join('');
    $$('[data-del]', el).forEach(b => b.onclick = async () => {
      if (!confirm('Supprimer cet enregistrement du cloud ?')) return;
      try { await cloud.deleteRecording(b.dataset.del); b.closest('[data-id]').outerHTML = ''; toast('Supprimé', 'ok'); } catch (e) { toast(e.message, 'bad'); }
    });
  } catch (e) { el.textContent = 'Impossible de charger : ' + e.message; }
}


export function onboarding(view) {
  document.querySelector('.tabbar')?.setAttribute('hidden', '');
  view.innerHTML = `
    <section class="card hero anim center" style="padding:28px 20px">
      <div class="splash-logo" style="width:72px;height:72px;margin:0 auto 12px;border-radius:22px;background:rgba(255,255,255,.18);display:grid;place-items:center">${icon('target', 36)}</div>
      <h1>IELTS General Training</h1>
      <p class="muted mb0">Ton coach de poche pour viser 7.5+ : cours complet, exercices corrigés, examens blancs, vocabulaire et suivi de progression. Fonctionne hors ligne.</p>
    </section>
    <section class="card anim">
      <h2>Comment ça marche</h2>
      <ul class="keypoints">
        <li>${icon('chart', 20)}<span><strong>Mesurer</strong> — un premier exercice par épreuve situe ton niveau.</span></li>
        <li>${icon('calendar', 20)}<span><strong>Planifier</strong> — chaque jour, un plan cible ton point faible.</span></li>
        <li>${icon('book', 20)}<span><strong>Apprendre</strong> — leçons courtes, en français, avec un quiz de vérification.</span></li>
        <li>${icon('flag', 20)}<span><strong>Corriger</strong> — erreurs et réponses « pas sûr » vont dans ton carnet d'erreurs.</span></li>
      </ul>
    </section>
    <section class="card anim">
      <label class="field"><span>Ton prénom</span><input type="text" id="name" value="Kemil" autocomplete="given-name"></label>
      <label class="field"><span>Band visé</span><select id="target">${[6, 6.5, 7, 7.5, 8, 8.5].map(v => `<option ${v === 7.5 ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label class="field"><span>Date de l'examen (optionnel)</span><input type="date" id="date"></label>
      <label class="field"><span>Temps disponible par jour</span><select id="mins">${[20, 30, 45, 60, 90].map(v => `<option ${v === 45 ? 'selected' : ''} value="${v}">${v} min</option>`).join('')}</select></label>
      <button class="btn block green" id="start">${icon('right')} Commencer</button>
    </section>`;
  view.querySelector('#start').onclick = () => {
    update(st => Object.assign(st.profile, { name: view.querySelector('#name').value.trim(), target: +view.querySelector('#target').value, examDate: view.querySelector('#date').value, dailyMinutes: +view.querySelector('#mins').value, onboarded: true }));
    document.querySelector('.tabbar')?.removeAttribute('hidden');
    location.hash = '#/';
  };
  return () => document.querySelector('.tabbar')?.removeAttribute('hidden');
}
