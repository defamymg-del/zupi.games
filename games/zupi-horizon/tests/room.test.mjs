import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import {
  Room,
  code,
  validCode,
  validPose,
  validRoster,
  checkpoints,
  score,
  ranking,
  LIMIT,
} from '../src/room.js';
import { cars } from '../src/physics.js';
import { events } from '../src/world.js';

const a = [cars[0].id, '#eb4112', -100, 3, 420, 0, 0, 0, 0, 10, 0, 1];
const row = (id = 1) => ({ id, a, at: 1, finish: null });
class Channel extends EventEmitter {
  peer = 'zupi-hz7-car-' + code(14);
  open = true;
  sent = [];
  send(packet) {
    this.sent.push(packet);
  }
  close() {
    if (this.open) {
      this.open = false;
      this.emit('close');
    }
  }
}
function setup(t) {
  const calls = [];
  const room = new Room({
    pose: () => a,
    climate: () => [15, 'clear'],
    refresh() {},
    enter() {},
    exit() {},
    snap() {},
    toast() {},
    race: (e) => calls.push(e),
  });
  t.after(() => room.leave());
  return { room, calls };
}
function hello(room) {
  const c = new Channel();
  room.incoming(c);
  c.emit('data', { t: 'hi', a });
  return c;
}
test('Only valid codes and bounded session data are accepted', () => {
  assert.ok(validCode(code()));
  for (const pin of ['ABC', '012345', '../xyz', null]) assert.ok(!validCode(pin));
  assert.ok(validPose(a));
  assert.ok(validRoster([row(), row(2)]));
  for (const [i, x] of [
    [0, 'unknown'],
    [1, 'blue'],
    [2, Infinity],
    [3, NaN],
    [4, 10000],
    [9, -1],
    [11, 2],
  ])
    assert.ok(!validPose(a.with(i, x)));
  for (const rows of [[row(), row()], [row(9)], [], [{ ...row(), finish: -1 }]])
    assert.ok(!validRoster(rows));
});
test('Every private course requires sequential gates, after countdown, with a fixed result', () => {
  assert.equal(events.length, 7);
  for (const e of events) {
    const route = checkpoints(e),
      p = row();
    const drive = ([x, z], elapsed) => score(p, a.with(2, x).with(4, z), route, elapsed);
    drive(route[1], -1);
    drive(route[3], 0);
    assert.equal(p.at, 1);
    for (let i = 1; i < route.length; i++) drive(route[i], i);
    assert.equal(p.finish, route.length - 1);
    drive(route.at(-1), 999);
    assert.equal(p.finish, route.length - 1);
  }
  const rows = [
    { ...row(1), at: 2 },
    { ...row(2), finish: 3 },
    { ...row(3), finish: 2 },
    { ...row(4), at: 3 },
  ];
  assert.deepEqual(
    ranking(rows).map((p) => p.id),
    [3, 2, 4, 1],
  );
});
test('Eight seats include the host, require approval and can be reused after a kick', (t) => {
  const { room, calls } = setup(t);
  room.live(1);
  const first = hello(room);
  assert.equal(room.total, 1);
  room.decide(first, false);
  assert.equal(first.sent[0].reason, 'denied');
  const seats = [];
  for (let i = 2; i <= LIMIT; i++) {
    const c = hello(room);
    room.decide(c, true);
    seats.push(c);
    assert.deepEqual(c.sent[0], { t: 'ok', id: i });
  }
  assert.equal(room.total, 8);
  assert.equal(hello(room).sent[0].reason, 'full');
  room.kick(3);
  assert.equal(room.total, 7);
  const next = hello(room);
  room.launch(events[0]);
  assert.equal(calls.length, 0);
  room.decide(next, true);
  assert.equal(next.sent[0].id, 3);
  room.launch(events[1]);
  assert.equal(hello(room).sent[0].reason, 'busy');
  next.emit('data', { t: 'frame', a, finish: 1, at: 100, credits: 123 });
  room.tick();
  assert.deepEqual(
    room.board.find((p) => p.id === 3),
    row(3),
  );
  room.launch(null);
  assert.deepEqual(calls, [events[1], null]);
  next.close();
  assert.equal(room.total, 7);
  hello(room);
  room.leave();
  assert.equal(room.waiting.size, 0);
  assert.equal(room.total, 0);
});
test('The guest starts each round once, rejects invalid states and cannot launch a race', (t) => {
  const { room, calls } = setup(t);
  room.live(2);
  room.launch(events[1]);
  assert.equal(calls.length, 0);
  const state = {
    t: 'state',
    board: [row(), row(2)],
    round: 1,
    event: events[0].id,
    elapsed: -3,
    climate: [20, 'rain'],
  };
  room.receive({ ...state, board: [row()] });
  assert.equal(calls.length, 0);
  room.receive(state);
  room.receive(state);
  assert.deepEqual(calls, [events[0]]);
  assert.equal(room.weather.weather, 'rain');
  room.receive({ ...state, round: 2, event: '' });
  assert.equal(room.event, null);
  room.receive({ t: 'bye', reason: 'closed' });
  assert.equal(room.phase, 'idle');
  assert.equal(room.weather, null);
});

test('Los destinos de Ámbar Norte están conectados, dentro de los límites y admiten poses online', async () => {
  const { roads, POI, gps, rideHeight } = await import('../src/world.js');
  assert.equal(roads.length, 11);
  for (const p of POI) {
    const path = gps({ x: -100, z: 420 }, p);
    assert.ok(path.length > 1 || p.id === 'festival');
    assert.ok(Math.hypot(path.at(-1).x - p.x, path.at(-1).z - p.z) < 15);
  }
  for (const r of roads)
    for (const [x, z] of r.pts) {
      assert.ok(Math.abs(x) <= 1700 && z >= -1810 && z <= 690);
      assert.ok(
        validPose(
          a
            .with(2, x)
            .with(4, z)
            .with(3, rideHeight(x, z) + 0.72),
        ),
      );
    }
});
