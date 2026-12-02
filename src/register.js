import { store } from './store.js';

const MOBILE = /^09\d{9}$/;

export function register(entry, capacity, log = console.log) {
  const requestId = crypto.randomUUID();

  if (!entry.name || !MOBILE.test(entry.mobile)) {
    log('invalid entry', entry.name, entry.mobile, requestId);
    return { ok: false, message: 'Invalid mobile number ' + entry.mobile + ' for ' + entry.name };
  }
  if (store.count(entry.event) > capacity) {
    return { ok: false, message: 'Sorry, this event is full.' };
  }
  store.add(entry);
  log('registered', entry, requestId);
  return { ok: true, message: 'You are registered.' };
}
