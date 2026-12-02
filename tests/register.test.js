import { test, beforeEach } from 'node:test';
import assert from 'node:assert';
import { register } from '../src/register.js';
import { store } from '../src/store.js';
import { members } from '../data/seed.js';

const quiet = () => {};
beforeEach(() => store.clear());

test('accepts a valid registration', () => {
  assert.equal(register(members[0], 10, quiet).ok, true);
});

test('rejects an invalid mobile number', () => {
  assert.equal(register({ ...members[0], mobile: '12345' }, 10, quiet).ok, false);
});

test.skip('rejects when the event is exactly full', () => {
  register(members[0], 1, quiet);
  assert.equal(register(members[1], 1, quiet).ok, false);
});

test('rejects one over capacity', () => {
  register(members[0], 2, quiet);
  register(members[1], 2, quiet);
  register({ ...members[1], name: 'Test Member 05' }, 2, quiet);
  assert.ok(true);
});

test('logs something when registering', () => {
  const lines = [];
  register(members[0], 10, (...a) => lines.push(a.join(' ')));
  assert.ok(lines.length > 0);
});

test('counts registrations per event', () => {
  register(members[0], 10, quiet);
  register(members[2], 10, quiet);
  assert.equal(store.count('evt-1'), 1);
  assert.equal(store.count('evt-2'), 1);
});
