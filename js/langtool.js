// Grammar, spelling and style check with LanguageTool (open source, LGPL) through its free public API.
// Limits of the public API: about 20 requests per minute and 20 KB of text per request, per IP.
// The text is sent to LanguageTool's servers (languagetool.org); nothing is sent until the learner asks.
const API = 'https://api.languagetool.org/v2/check';

// LanguageTool categories → French label + IELTS criterion they mostly affect.
const CATS = {
  GRAMMAR: ['Grammaire', 'GRA'],
  PUNCTUATION: ['Ponctuation', 'GRA'],
  TYPOS: ['Orthographe', 'LR'],
  CASING: ['Majuscules', 'GRA'],
  CONFUSED_WORDS: ['Mots confondus', 'LR'],
  COLLOCATIONS: ['Collocations', 'LR'],
  NONSTANDARD_PHRASES: ['Tournures', 'LR'],
  SEMANTICS: ['Sens', 'LR'],
  REDUNDANCY: ['Redondance', 'LR'],
  STYLE: ['Style', 'LR'],
  BRITISH_ENGLISH: ['Anglais britannique', 'LR'],
  AMERICAN_ENGLISH_STYLE: ['Anglais américain', 'LR'],
  MISC: ['Divers', 'GRA']
};
export const category = id => CATS[id] || [id.charAt(0) + id.slice(1).toLowerCase().replace(/_/g, ' '), 'GRA'];

export async function check(text, { language = 'en-GB' } = {}) {
  const body = new URLSearchParams({
    text, language,
    // Curly quotes and dashes don't matter on an exam paper
    disabledCategories: 'TYPOGRAPHY',
    disabledRules: 'EN_QUOTES,DASH_RULE,WHITESPACE_RULE'
  });
  if (new Blob([text]).size > 19000) throw new Error('Texte trop long pour la vérification (20 Ko max).');
  let res;
  try { res = await fetch(API, { method: 'POST', body }); }
  catch { throw new Error('LanguageTool injoignable : vérifie ta connexion.'); }
  if (res.status === 429) throw new Error('Trop de vérifications d\'affilée : réessaie dans une minute.');
  if (!res.ok) throw new Error(`LanguageTool : erreur ${res.status}`);
  const data = await res.json();
  const matches = data.matches.map(m => {
    const [label, crit] = category(m.rule.category.id);
    return {
      offset: m.offset, length: m.length, message: m.message, short: m.shortMessage || '',
      replacements: m.replacements.slice(0, 4).map(r => r.value),
      ruleId: m.rule.id, catId: m.rule.category.id, label, crit,
      bad: text.slice(m.offset, m.offset + m.length)
    };
  });
  // Share of sentences with no issue: the examiners' GRA yardstick
  // (band 7: "frequent error-free sentences"; band 8: "the majority of sentences are error-free").
  const ranges = (data.sentenceRanges || []).filter(([s, e]) => text.slice(s, e).trim().length > 1);
  const clean = ranges.filter(([s, e]) => !matches.some(m => m.offset < e && m.offset + m.length > s)).length;
  return { matches, sentences: ranges.length, clean };
}
