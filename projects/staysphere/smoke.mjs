import assert from 'node:assert/strict';

const base = process.argv[2] ?? 'http://localhost:5165';
const date = offset => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

async function request(route, { method = 'GET', body, cookie, withHeader = true } = {}) {
  const headers = {};
  if (withHeader) headers['X-StaySphere-Demo'] = '1';
  if (cookie) headers.Cookie = cookie;
  if (body) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + route, {
    method, headers, body: body && JSON.stringify(body),
  });
  return { response, data: (response.headers.get('content-type') || '').includes('json') ? await response.json() : null };
}

assert.equal((await request('/health/ready')).response.status, 200);
assert.equal((await request('/api/reservations/')).response.status, 401);
assert.equal((await request('/api/session', { method: 'POST', withHeader: false })).response.status, 400);
const session = await request('/api/session', { method: 'POST' });
assert.equal(session.response.status, 200);
const cookie = session.response.headers.get('set-cookie').split(';')[0];
assert.equal((await request('/api/host/analytics?from=' + date(1) + '&to=' + date(8), { cookie })).response.status, 403);
const catalog = await request('/api/properties?city=Boston&guests=2&checkIn=' + date(1) + '&checkOut=' + date(3));
assert.equal(catalog.response.status, 200);
assert.ok(catalog.data.items.length > 0);
const body = { propertyId: catalog.data.items[0].id, checkIn: date(1), checkOut: date(3), guests: 2, requestKey: crypto.randomUUID() };
const hold = body => request('/api/reservations/hold', { method: 'POST', body, cookie });
const contenders = [body, { ...body, requestKey: crypto.randomUUID() }];
const outcomes = await Promise.all(contenders.map(hold));
assert.deepEqual(outcomes.map(result => result.response.status).sort(), [200, 409]);
const winner = outcomes.find(result => result.response.status === 200);
const winnerIndex = outcomes.indexOf(winner);
const winningReplay = await hold(contenders[winnerIndex]);
assert.equal(winningReplay.data.id, winner.data.id);
for (const [action, state] of [['confirm', 'Confirmed'], ['cancel', 'Cancelled']]) {
  const result = await request('/api/reservations/' + winner.data.id + '/' + action, { method: 'POST', cookie });
  assert.equal(result.response.status, 200);
  assert.equal(result.data.status, state);
}
console.log('PASS readiness, role policies, catalog availability, parallel holds, mock confirmation, cancellation.');
