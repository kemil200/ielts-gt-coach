import { icon, esc, MODULES, toast, timer, fmtTime, setTitle, $$, pop, shuffle } from '../ui.js';
import { get, update, uid, today, logMinutes, markPlan } from '../store.js';
import { criteriaBand } from '../scoring.js';
import * as data from '../data.js';
import * as tts from '../tts.js';
import * as asr from '../asr.js';
import * as cloud from '../cloud.js';

const CRIT = [
  ['FC', 'Fluency & Coherence', { 5: 'Pauses fréquentes, répétitions, réponses courtes.', 6: 'Parle longuement mais perd parfois le fil ; connecteurs répétitifs.', 7: 'Parle longuement sans effort visible ; quelques hésitations liées à la langue.', 8: 'Fluide, hésitations surtout liées aux idées, développement cohérent.', 9: 'Parfaitement fluide et naturel.' }],
  ['LR', 'Lexical Resource', { 5: 'Vocabulaire limité, paraphrase difficile.', 6: 'Assez de vocabulaire pour développer, quelques erreurs de choix.', 7: 'Vocabulaire moins courant, expressions idiomatiques, paraphrase efficace.', 8: 'Vocabulaire riche et précis, idiomes bien placés.', 9: 'Totalement naturel et précis.' }],
  ['GRA', 'Grammatical Range & Accuracy', { 5: 'Phrases simples, erreurs fréquentes.', 6: 'Structures simples et complexes, erreurs sur les complexes.', 7: 'Structures complexes variées, beaucoup de phrases sans erreur.', 8: 'Large gamme, majorité de phrases sans erreur.', 9: 'Précision totale.' }],
  ['P', 'Pronunciation', { 5: 'Souvent difficile à comprendre.', 6: 'Compréhensible, accent présent, intonation limitée.', 7: 'Facile à comprendre, bon contrôle de l\'intonation et de l\'accentuation.', 8: 'Très clair, rares écarts, rythme naturel.', 9: 'Effortless, prononciation au service du sens.' }]
];

// ---------- recorder + live transcript (Vosk offline, or the browser's Web Speech API) ----------
function recorder() {
  let mr = null, chunks = [], stream = null, rec = null, vosk = null, transcript = '';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mode = asr.engine();
  return {
    get transcript() { return transcript; },
    get engine() { return mode; },
    async start(onText, onStatus = () => {}) {
      transcript = '';
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
        mr = new MediaRecorder(stream); chunks = [];
        mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        mr.start();
      } catch (e) { toast('Micro indisponible : autorise l\'accès au micro.', 'bad'); throw e; }
      if (mode === 'vosk') {
        // recording starts immediately; transcription joins as soon as the model is loaded
        vosk = asr.transcribe(stream, t => { transcript = t; onText && onText(t); }, onStatus)
          .catch(err => { console.warn(err); onStatus('Reconnaissance hors ligne indisponible'); return null; });
      } else if (mode === 'web' && SR) {
        try {
          rec = new SR(); rec.lang = 'en-GB'; rec.continuous = true; rec.interimResults = true;
          rec.onresult = ev => {
            let finalT = '', interim = '';
            for (let i = 0; i < ev.results.length; i++) (ev.results[i].isFinal ? (finalT += ev.results[i][0].transcript + ' ') : (interim += ev.results[i][0].transcript));
            transcript = (finalT + interim).trim(); onText && onText(transcript);
          };
          rec.onend = () => { if (mr && mr.state === 'recording') { try { rec.start(); } catch {} } };
          rec.start();
        } catch { rec = null; }
      }
    },
    async stop() {
      if (rec) { try { rec.onend = null; rec.stop(); } catch {} }
      if (vosk) { const ctl = await vosk; if (ctl) { const t = await ctl.stop(); if (t) transcript = t; } vosk = null; }
      return new Promise(res => {
        if (!mr || mr.state === 'inactive') { stream && stream.getTracks().forEach(t => t.stop()); return res(null); }
        mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); };
        mr.stop();
      });
    },
    kill() {
      try { rec && rec.stop(); } catch {}
      if (vosk) vosk.then(c => c && c.stop()).catch(() => {});
      try { mr && mr.state !== 'inactive' && mr.stop(); } catch {}
      stream && stream.getTracks().forEach(t => t.stop());
    }
  };
}

function speechStats(text, sec) {
  const words = (text.match(/[A-Za-z']+/g) || []);
  const fillers = (text.toLowerCase().match(/\b(um+|uh+|er+|erm|like|you know|i mean|actually|basically)\b/g) || []).length;
  return { words: words.length, wpm: sec ? Math.round(words.length / (sec / 60)) : 0, fillers };
}

function selfAssess(container, onChange) {
  const self = {};
  container.innerHTML = `${CRIT.map(([k, name]) => `<div class="crit" data-crit="${k}"><strong>${k} · ${name}</strong>
    <div class="seg" role="group" aria-label="${name}">${[5, 6, 7, 8, 9].map(b => `<button data-b="${b}" aria-pressed="false">${b}</button>`).join('')}</div>
    <div class="muted small mt" data-desc>Réécoute-toi, puis choisis.</div></div>`).join('')}`;
  $$('.crit', container).forEach(c => {
    const d = CRIT.find(x => x[0] === c.dataset.crit)[2];
    $$('button', c).forEach(b => b.addEventListener('click', () => {
      $$('button', c).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      self[c.dataset.crit] = +b.dataset.b; c.querySelector('[data-desc]').textContent = d[b.dataset.b];
      onChange && onChange(self);
    }));
  });
  return self;
}

function micSupported() { return !!(navigator.mediaDevices && window.MediaRecorder); }

export async function list(view) {
  const sp = await data.speaking();
  const s = get();
  const done = new Set(s.speaking.map(x => x.promptId));
  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">Speaking</h1><p class="muted small mb0">11 à 14 minutes en face à face. Part 1 : questions sur toi · Part 2 : monologue de 2 min · Part 3 : discussion abstraite.</p></section>
    ${!micSupported() ? `<div class="callout anim">${icon('alert')}<div>Enregistrement indisponible sur ce navigateur. Tu peux t'entraîner à voix haute quand même.</div></div>` : ''}
    <a class="list-item anim" href="#/speaking/p1"><span class="lead" style="background:${MODULES.speaking.color}">1</span><span class="meta"><strong>Part 1 — Interview</strong><span>Questions posées à voix haute, réponses enregistrées</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/speaking/pron"><span class="lead" style="background:var(--c-gram)">${icon('volume')}</span><span class="meta"><strong>Prononciation pour francophones</strong><span>${(sp.pronunciation || []).length} mini-leçons</span></span>${icon('right', 20)}</a>
    <div class="section-title anim"><h2>Part 2 & 3 — Cue cards</h2><span class="muted small">${(sp.part2 || []).length}</span></div>
    ${(sp.part2 || []).map(c => `<a class="list-item anim ${done.has(c.id) ? 'done' : ''}" href="#/speaking/p2/${c.id}"><span class="lead" style="background:${MODULES.speaking.color}">${icon(done.has(c.id) ? 'check' : 'mic')}</span><span class="meta"><strong>${esc(c.cue)}</strong><span>${esc(c.topic)}</span></span>${icon('right', 20)}</a>`).join('')}
    ${sp.phrases ? `<div class="section-title anim"><h2>Expressions utiles</h2></div>${Object.entries(sp.phrases).map(([k, arr]) => `<details class="acc anim"><summary>${esc({ buyingTime: 'Gagner du temps', opinions: 'Donner son avis', speculating: 'Spéculer', comparing: 'Comparer', rephrasing: 'Reformuler' }[k] || k)}</summary><div><ul class="keypoints">${arr.map(x => `<li>${icon('right', 18)}<span>${esc(x)}</span></li>`).join('')}</ul></div></details>`).join('')}` : ''}
  `;
}

export async function part1(view) {
  const sp = await data.speaking();
  const topics = sp.part1 || [];
  if (!topics.length) { view.innerHTML = '<div class="empty">Pas de contenu.</div>'; return; }
  const chosen = shuffle(topics).slice(0, 3);
  const qs = chosen.flatMap(t => t.questions.slice(0, 4).map(q => ({ topic: t.topic, q, tips: t.tips })));
  let i = 0; const takes = []; let rec = null; const started = Date.now(); let t = null;

  const paint = () => {
    const cur = qs[i];
    view.innerHTML = `
      <section class="card anim"><div class="row between"><span class="chip pri">${esc(cur.topic)}</span><span class="muted small">Question ${i + 1}/${qs.length}</span></div>
        <div class="bar mt"><i style="transform:scaleX(${i / qs.length});transform-origin:left"></i></div>
        <h2 class="mt">${esc(cur.q)}</h2>
        <button class="btn ghost sm" id="hear">${icon('volume', 16)} Réentendre la question</button>
      </section>
      <section class="card anim center">
        <div class="big-timer" id="t">00:00</div>
        <p class="muted small" id="hint">Vise 2 à 4 phrases (≈ 20-30 s) : réponse + raison + exemple.</p>
        <div class="btn-row"><button class="btn" id="rec">${icon('mic')} Répondre</button><button class="btn ghost" id="skip">Suivante ${icon('right', 18)}</button></div>
        <p class="small mt" id="live" style="text-align:left"></p>
      </section>
      ${cur.tips ? `<div class="callout info anim">${icon('spark')}<div>${esc(cur.tips)}</div></div>` : ''}`;
    tts.speak(cur.q, 'en-GB', 0.95);
    view.querySelector('#hear').onclick = () => tts.speak(cur.q, 'en-GB', 0.95);
    view.querySelector('#skip').onclick = () => next();
    view.querySelector('#rec').onclick = async (e) => {
      const btn = e.currentTarget;
      if (!rec) {
        if (!micSupported()) { toast('Micro indisponible'); return; }
        rec = recorder(); tts.stopAll();
        try { await rec.start(txt => (view.querySelector('#live').textContent = txt), st => { const l = view.querySelector('#live'); if (l && !rec?.transcript) l.textContent = st; }); } catch { rec = null; return; }
        t = timer(view.querySelector('#t'), 0, { countUp: true }).start();
        btn.innerHTML = `<span class="rec-dot"></span> Terminer`; btn.classList.add('danger');
      } else {
        const blob = await rec.stop(); t.stop();
        takes.push({ q: qs[i].q, url: blob ? URL.createObjectURL(blob) : null, transcript: rec.transcript, sec: t.elapsed });
        rec = null; next();
      }
    };
  };
  const next = () => { i++; i < qs.length ? paint() : finish(); };
  const finish = () => {
    const sec = Math.round((Date.now() - started) / 1000);
    view.innerHTML = `<section class="card anim"><h1>Réécoute-toi</h1><p class="muted small">Écoute chaque réponse : as-tu développé (raison + exemple) ? As-tu hésité sur des mots ?</p></section>
      ${takes.map(tk => { const st = speechStats(tk.transcript || '', tk.sec); return `<section class="card anim"><strong>${esc(tk.q)}</strong>${tk.url ? `<audio controls src="${tk.url}" style="width:100%;margin-top:8px"></audio>` : ''}${tk.transcript ? `<p class="small mt mb0">${esc(tk.transcript)}</p><p class="tiny muted mb0">${st.words} mots · ${tk.sec}s · ${st.fillers} mots de remplissage</p>` : ''}</section>`; }).join('')}
      <section class="card anim"><h2>Auto-évaluation</h2><div id="sa"></div><div class="row between mt"><span>Band estimé</span><strong class="band-big" style="font-size:2rem" id="sb">–</strong></div></section>
      <button class="btn block green anim" id="save">${icon('check')} Enregistrer la séance</button>`;
    const self = selfAssess(view.querySelector('#sa'), s => { if (Object.keys(s).length === 4) { const el = view.querySelector('#sb'); el.textContent = criteriaBand(s); pop(el); } });
    view.querySelector('#save').onclick = () => {
      const band = Object.keys(self).length === 4 ? criteriaBand(self) : null;
      update(s => s.speaking.push({ id: uid(), part: 'p1', promptId: 'p1', date: today(), sec, self: { ...self }, band }));
      logMinutes(sec / 60); markPlan('practice-speaking'); toast('Séance enregistrée', 'ok'); location.hash = '#/speaking';
    };
    if (window.gsap) window.gsap.fromTo($$('.anim', view), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.35 });
  };
  paint();
  return () => { rec && rec.kill(); t && t.stop(); tts.stopAll(); };
}

export async function part2(view, id) {
  const sp = await data.speaking();
  const c = (sp.part2 || []).find(x => x.id === id);
  if (!c) { view.innerHTML = '<div class="empty">Cue card introuvable.</div>'; return; }
  const started = Date.now();
  let rec = null, t = null, blobUrl = null, blob = null, transcript = '', talkSec = 0;

  view.innerHTML = `
    <section class="card cue anim">
      <span class="chip pri">${esc(c.topic)}</span>
      <h2 class="mt">${esc(c.cue)}</h2>
      <p class="mb0">You should say:</p>
      <ul>${c.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    </section>
    <section class="card anim center" id="stage">
      <div class="muted small" id="phase">Étape 1 · Préparation (1 minute)</div>
      <div class="big-timer" id="t">01:00</div>
      <textarea id="notes" rows="4" placeholder="Notes : 1 mot-clé par point, pas de phrases complètes" style="text-align:left"></textarea>
      <div class="btn-row mt"><button class="btn" id="go">${icon('play')} Lancer la préparation</button></div>
      <p class="small mt" id="live" style="text-align:left"></p>
    </section>
    <div id="after"></div>`;

  const stage = view.querySelector('#stage');
  const go = view.querySelector('#go');
  const timeEl = view.querySelector('#t');

  const startTalk = async () => {
    t && t.stop();
    view.querySelector('#phase').textContent = 'Étape 2 · Parle pendant 2 minutes (l\'examinateur t\'arrêtera)';
    if (!micSupported()) { toast('Micro indisponible : parle à voix haute quand même.'); }
    else { rec = recorder(); try { await rec.start(txt => { transcript = txt; view.querySelector('#live').textContent = txt; }, st => { const l = view.querySelector('#live'); if (l && !transcript) l.textContent = st; }); } catch { rec = null; } }
    go.innerHTML = `<span class="rec-dot"></span> Terminer`; go.classList.add('danger');
    go.onclick = () => endTalk();
    t = timer(timeEl, 120, { onEnd: () => { toast('2 minutes : l\'examinateur t\'interrompt ici.'); endTalk(); } }).start();
  };

  const endTalk = async () => {
    talkSec = t ? 120 - t.left : 0; t && t.stop();
    if (rec) { blob = await rec.stop(); transcript = rec.transcript || transcript; if (blob) blobUrl = URL.createObjectURL(blob); rec = null; }
    const st = speechStats(transcript, talkSec);
    stage.innerHTML = `<h2>Ta prise</h2>${blobUrl ? `<audio controls src="${blobUrl}" style="width:100%"></audio>
      <button class="btn ghost sm mt" id="to-cloud">${icon('upload', 16)} ${cloud.enabled() ? 'Sauver dans le cloud' : 'Sauver dans le cloud (active la synchro dans les réglages)'}</button>` : ''}
      <div class="grid4 mt"><div class="kpi"><strong>${fmtTime(talkSec)}</strong><span>durée</span></div><div class="kpi"><strong>${st.words || '–'}</strong><span>mots</span></div><div class="kpi"><strong>${st.wpm || '–'}</strong><span>mots/min</span></div><div class="kpi"><strong>${transcript ? st.fillers : '–'}</strong><span>remplissage</span></div></div>
      <p class="muted small mt mb0">${talkSec < 90 ? 'Moins de 1 min 30 : développe davantage chaque point (exemple, détail, sentiment).' : 'Bonne durée. Vérifie maintenant la variété du vocabulaire et des temps.'} ${transcript ? '' : '(Pas de transcription : active la reconnaissance hors ligne dans les réglages.)'}</p>
      ${transcript ? `<details class="acc mt" style="text-align:left"><summary>Transcription</summary><div class="small">${esc(transcript)}</div></details>` : ''}`;
    const up = stage.querySelector('#to-cloud');
    if (up) up.onclick = async () => {
      if (!cloud.enabled()) { location.hash = '#/settings'; return; }
      up.disabled = true; up.textContent = 'Envoi…';
      try { await cloud.uploadRecording(blob, { label: `Part 2 · ${c.title || c.topic || c.id}`, duration: talkSec, transcript }); up.textContent = 'Sauvée dans le cloud ✓'; toast('Prise sauvée dans le cloud', 'ok'); }
      catch (e) { up.disabled = false; up.textContent = 'Réessayer l\'envoi'; toast(e.message, 'bad'); }
    };
    const after = view.querySelector('#after');
    after.innerHTML = `
      ${c.followUp?.length ? `<section class="card"><h3>Questions de suivi (Part 2)</h3><ul>${c.followUp.map(q => `<li>${esc(q)}</li>`).join('')}</ul></section>` : ''}
      <section class="card"><h2>Part 3 — Discussion</h2><p class="muted small">Réponses plus longues et abstraites : opinion → raison → exemple → nuance. Clique pour entendre la question.</p>
        ${(c.part3 || []).map(q => `<button class="mcq-opt" data-say="${esc(q)}">${icon('volume', 18)} <span>${esc(q)}</span></button>`).join('')}</section>
      <section class="card"><h2>Réponse modèle (band 8)</h2><div class="model">${c.sample || ''}</div>
        ${c.vocab?.length ? `<h3 class="mt">Vocabulaire à réutiliser</h3><div class="row wrap" style="gap:6px">${c.vocab.map(v => `<span class="chip pri">${esc(v)}</span>`).join('')}</div>` : ''}
        <button class="btn ghost sm mt" id="hear-model">${icon('volume', 16)} Écouter le modèle</button></section>
      <section class="card"><h2>Auto-évaluation</h2><div id="sa"></div><div class="row between mt"><span>Band estimé</span><strong class="band-big" style="font-size:2rem" id="sb">–</strong></div></section>
      <button class="btn block green" id="save">${icon('check')} Enregistrer</button>`;
    $$('[data-say]', after).forEach(b => b.addEventListener('click', () => tts.speak(b.dataset.say, 'en-GB', 0.95)));
    after.querySelector('#hear-model').onclick = () => { const d = document.createElement('div'); d.innerHTML = c.sample || ''; tts.speak(d.textContent, 'en-GB', 1); };
    const self = selfAssess(after.querySelector('#sa'), s => { if (Object.keys(s).length === 4) { const el = after.querySelector('#sb'); el.textContent = criteriaBand(s); pop(el); } });
    after.querySelector('#save').onclick = () => {
      const band = Object.keys(self).length === 4 ? criteriaBand(self) : null;
      const sec = Math.round((Date.now() - started) / 1000);
      update(s => s.speaking.push({ id: uid(), part: 'p2', promptId: c.id, date: today(), sec, talkSec, self: { ...self }, band }));
      logMinutes(sec / 60); markPlan('practice-speaking'); toast('Enregistré', 'ok'); location.hash = '#/speaking';
    };
    if (window.gsap) window.gsap.fromTo(after.children, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.4, ease: 'power3.out' });
  };

  go.onclick = () => {
    go.innerHTML = `${icon('right')} Je suis prêt, je parle`;
    go.onclick = () => startTalk();
    view.querySelector('#notes').focus();
    t = timer(timeEl, 60, { onEnd: () => startTalk() }).start();
  };

  return () => { rec && rec.kill(); t && t.stop(); tts.stopAll(); };
}

export async function pron(view) {
  const sp = await data.speaking();
  view.innerHTML = `<section class="card anim"><h1 class="mb0">Prononciation</h1><p class="muted small mb0">La Pronunciation compte pour 25 % de ta note d'oral. Clique sur les exemples en gras pour les entendre.</p></section>
    ${(sp.pronunciation || []).map(p => `<details class="acc anim"><summary>${esc(p.title)}</summary><div class="prose">${p.body}</div></details>`).join('')}`;
  view.addEventListener('click', e => { const b = e.target.closest('.prose strong, .prose em'); if (b) tts.speak(b.textContent, 'en-GB', 0.85); });
}
