// Lazy loaders for content modules (cached by the service worker for offline use).
const cache = {};
const load = name => (cache[name] ||= import(`./data/${name}.js`).then(m => m.default).catch(err => {
  delete cache[name];
  console.error(`content ${name} failed`, err);
  return name === 'writing' || name === 'speaking' || name === 'repair' ? {} : [];
}));

export const lessons = () => load('lessons');
export const reading = () => load('reading');
export const listening = () => load('listening');
export const writing = () => load('writing');
export const speaking = () => load('speaking');
export const vocab = () => load('vocab');
export const grammar = () => load('grammar');
export const paraphrase = () => load('paraphrase');
export const repair = () => load('repair');
